'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { rimeAPI } from '@/lib/rime-api';
import type { RimeProcessResult } from '@/lib/rime-types';

export interface RimeState {
  isReady: boolean;
  isInitializing: boolean;
  error: string | null;
  preedit: string;           // 当前拼音（会逐字母增长）
  candidates: string[];      // 候选词列表
  committedText: string;     // 已上屏的文字
  lastHead: string;          // 上一次的 head 值，用于检测变化（避免重复累加）
  pageInfo: {                // 分页信息
    currentPage: number;     // 当前页码（从0开始）
    isLastPage: boolean;     // 是否最后一页
    pageSize: number;        // 每页候选词数量
  };
}

export function useRime() {
  const [state, setState] = useState<RimeState>({
    isReady: false,
    isInitializing: false,
    error: null,
    preedit: '',
    candidates: [],
    committedText: '',
    lastHead: '',  // 追踪上一次的 head 值，避免重复累加
    pageInfo: {
      currentPage: 0,
      isLastPage: true,
      pageSize: 5,
    },
  });

  const initPromiseRef = useRef<Promise<void> | null>(null);

  // 初始化 RIME
  const initialize = useCallback(async () => {
    if (state.isReady || state.isInitializing) {
      return;
    }

    // 如果已经有初始化 Promise，复用它
    if (initPromiseRef.current) {
      return initPromiseRef.current;
    }

    setState(prev => ({ ...prev, isInitializing: true, error: null }));

    initPromiseRef.current = (async () => {
      try {
        await rimeAPI.init();
        setState(prev => ({
          ...prev,
          isReady: true,
          isInitializing: false,
        }));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to initialize RIME';
        setState(prev => ({
          ...prev,
          isReady: false,
          isInitializing: false,
          error: errorMessage,
        }));
        throw error;
      }
    })();

    return initPromiseRef.current;
  }, [state.isReady, state.isInitializing]);

  // 处理按键输入 - 返回新的候选词列表以避免React state异步更新的问题
  const processKey = useCallback(async (key: string): Promise<string[]> => {
    if (!state.isReady) {
      console.warn('[useRime] RIME not ready, ignoring key:', key);
      return [];
    }

    console.log('[useRime] Processing key:', key);
    try {
      const result: RimeProcessResult = await rimeAPI.processKey(key);
      console.log('[useRime] Process result:', result);
      console.log('[useRime] Full result JSON:', JSON.stringify(result, null, 2));

      // 提取候选词列表
      let newCandidates: string[] = [];
      if ('context' in result && result.context) {
        // 标准 librime 格式
        newCandidates = result.context.menu.candidates.map(c => c.text) || [];
      } else if ('body' in result && result.candidates) {
        // My RIME 格式
        newCandidates = result.candidates.map(c => c.text) || [];
      }

      // 输出候选词的 Unicode 信息，帮助调试字体问题
      if (newCandidates.length > 0) {
        const candidatesWithUnicode = newCandidates.map((text, index) => ({
          index: index + 1,
          text: text,
          unicode: Array.from(text).map(char => `U+${char.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(' ')
        }));
        console.log('[useRime] Candidates with Unicode:', candidatesWithUnicode);
      }

      // 更新状态（异步）
      setState(prev => {
        const newState = { ...prev };

        // 优先检查 My RIME 的 head 字段（选择候选词后的中间状态）
        // 注意：head 字段只是中间状态，不是真正的上屏，不应该累加到 committedText
        // 只有 committed 字段才是真正的上屏
        if ('head' in result && result.head && result.head !== prev.lastHead) {
          console.log(`[useRime] ✅ 检测到 head 字段变化（中间状态）: "${result.head}" (上次: "${prev.lastHead}")`);
          newState.lastHead = result.head;  // 更新 lastHead 到 state
          // ❌ 不累加到 committedText！head 不是真正的上屏
          // head 状态下，preedit 是 body，candidates 保留（因为还有剩余拼音）
          newState.preedit = result.body || '';
          newState.candidates = result.candidates?.map(c => c.text) || [];
          newState.pageInfo = {
            currentPage: result.page || 0,
            isLastPage: result.isLastPage ?? true,
            pageSize: result.candidates?.length || 5,
          };
          console.log(`[useRime] head 中间状态，preedit: "${newState.preedit}"，candidates: ${newState.candidates.length} 个`);
          return newState;
        }

        // head 字段存在但未改变，只更新 preedit 和 candidates（不累加 committedText）
        if ('head' in result && result.head === prev.lastHead) {
          console.log(`[useRime] head 字段未变化 ("${result.head}")，跳过重复累加`);
          newState.preedit = result.body || '';
          newState.candidates = result.candidates?.map(c => c.text) || [];
          newState.pageInfo = {
            currentPage: result.page || 0,
            isLastPage: result.isLastPage ?? true,
            pageSize: result.candidates?.length || 5,
          };
          return newState;
        }

        // 检查上屏文字（My RIME 的 committed 字段）
        if ('committed' in result && result.committed) {
          console.log(`[useRime] 完全上屏 (committed): "${result.committed}"`);
          newState.lastHead = '';  // 清空 head 追踪，因为已经完全上屏
          newState.committedText = prev.committedText + result.committed;
          newState.preedit = '';
          newState.candidates = [];
          return newState;
        }

        // 检查标准 librime 格式的上屏文字
        if (result.commit?.text) {
          console.log(`[useRime] 完全上屏 (commit.text): "${result.commit.text}"`);
          newState.lastHead = '';  // 清空 head 追踪，因为已经完全上屏
          newState.committedText = prev.committedText + result.commit.text;
          newState.preedit = '';
          newState.candidates = [];
          return newState;
        }

        // 更新拼音和候选词 - 支持两种格式
        if ('context' in result && result.context) {
          // 标准 librime 格式
          newState.preedit = result.context.composition.preedit || '';
          newState.candidates = result.context.menu.candidates.map(c => c.text) || [];
          newState.pageInfo = {
            currentPage: result.context.menu.page_no || 0,
            isLastPage: result.context.menu.is_last_page ?? true,
            pageSize: result.context.menu.page_size || 5,
          };
        } else if ('body' in result) {
          // My RIME 格式
          newState.preedit = result.body || '';
          newState.candidates = result.candidates?.map(c => c.text) || [];
          newState.pageInfo = {
            currentPage: result.page || 0,
            isLastPage: result.isLastPage ?? true,
            pageSize: result.candidates?.length || 5,
          };
        } else {
          // 没有有效数据，说明输入结束
          newState.preedit = '';
          newState.candidates = [];
          newState.pageInfo = {
            currentPage: 0,
            isLastPage: true,
            pageSize: 5,
          };
        }

        return newState;
      });

      // 立即返回新的候选词列表（同步），不等待setState完成
      return newCandidates;
    } catch (error) {
      console.error('Error processing key:', error);
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error processing key',
      }));
      return [];
    }
  }, [state.isReady]);

  // 选择候选词
  const selectCandidate = useCallback(async (index: number): Promise<void> => {
    if (!state.isReady) {
      return;
    }

    try {
      await rimeAPI.selectCandidate(index);
      // selectCandidate 会触发文字上屏，需要再次获取状态
      // 这里简化处理，直接发送空格键来确认选择
      await processKey(' ');
    } catch (error) {
      console.error('Error selecting candidate:', error);
    }
  }, [state.isReady, processKey]);

  // 清空当前输入
  const clearComposition = useCallback(async (): Promise<void> => {
    if (!state.isReady) {
      return;
    }

    try {
      await rimeAPI.clearComposition();
      setState(prev => ({
        ...prev,
        preedit: '',
        candidates: [],
      }));
    } catch (error) {
      console.error('Error clearing composition:', error);
    }
  }, [state.isReady]);

  // 重置所有状态
  const reset = useCallback(() => {
    setState({
      isReady: state.isReady,
      isInitializing: state.isInitializing,
      error: null,
      preedit: '',
      candidates: [],
      committedText: '',
      lastHead: '',  // 清空 head 追踪
      pageInfo: {
        currentPage: 0,
        isLastPage: true,
        pageSize: 5,
      },
    });
  }, [state.isReady, state.isInitializing]);

  // 翻页 - 返回新的候选词列表
  const changePage = useCallback(async (isNext: boolean): Promise<string[]> => {
    if (!state.isReady) {
      console.warn('[useRime] RIME not ready, ignoring page change');
      return [];
    }

    try {
      // 使用 RIME 的翻页按键：= 为下一页，- 为上一页
      const pageKey = isNext ? '=' : '-';
      return await processKey(pageKey);
    } catch (error) {
      console.error('Error changing page:', error);
      return [];
    }
  }, [state.isReady, processKey]);

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      // 不销毁 Worker，因为它是单例，可能会被其他组件使用
    };
  }, []);

  return {
    ...state,
    initialize,
    processKey,
    selectCandidate,
    clearComposition,
    reset,
    changePage,
  };
}
