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
}

export function useRime() {
  const [state, setState] = useState<RimeState>({
    isReady: false,
    isInitializing: false,
    error: null,
    preedit: '',
    candidates: [],
    committedText: '',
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

  // 处理按键输入
  const processKey = useCallback(async (key: string): Promise<void> => {
    if (!state.isReady) {
      console.warn('[useRime] RIME not ready, ignoring key:', key);
      return;
    }

    console.log('[useRime] Processing key:', key);
    try {
      const result: RimeProcessResult = await rimeAPI.processKey(key);
      console.log('[useRime] Process result:', result);
      console.log('[useRime] Full result JSON:', JSON.stringify(result, null, 2));

      // 更新状态
      setState(prev => {
        const newState = { ...prev };

        // 优先检查上屏文字（My RIME 的 committed 字段）
        if ('committed' in result && result.committed) {
          newState.committedText = prev.committedText + result.committed;
          newState.preedit = '';
          newState.candidates = [];
          return newState;
        }

        // 检查标准 librime 格式的上屏文字
        if (result.commit?.text) {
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
        } else if ('body' in result) {
          // My RIME 格式
          newState.preedit = result.body || '';
          newState.candidates = result.candidates?.map(c => c.text) || [];
        } else {
          // 没有有效数据，说明输入结束
          newState.preedit = '';
          newState.candidates = [];
        }

        return newState;
      });
    } catch (error) {
      console.error('Error processing key:', error);
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Error processing key',
      }));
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
    });
  }, [state.isReady, state.isInitializing]);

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
  };
}
