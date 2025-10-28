'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRime } from './useRime';
import { novelSegments } from '@/data/novel-content';

// 字符段定义
export interface CharSegment {
  pinyin: string;  // 单字拼音
  text: string;    // 单个汉字
}

// 词段定义（拼音 + 对应文字）
export interface WordSegment {
  pinyin: string;  // 词的完整拼音，如 "jintian"
  text: string;    // 对应的中文，如 "今天"
  chars: CharSegment[];  // 字级别拆分（用于单字输入）
}

export interface TypingState {
  segments: WordSegment[];    // 预定义的拼音序列
  currentSegmentIndex: number; // 当前在第几个词
  currentLetterIndex: number;  // 当前词输入到第几个字母
  displayedText: string;       // 已显示的文本
  isAnimating: boolean;        // 是否正在动画中
  currentStage: 'idle' | 'typing' | 'candidates' | 'committing';
  currentPinyin: string;       // 当前拼音（会逐字母增长）
  currentCandidates: string[]; // 当前候选词
  progress: number;            // 进度百分比
}

export function useTyping(novelContent: string) {
  const rime = useRime();

  const [state, setState] = useState<TypingState>({
    segments: novelSegments,
    currentSegmentIndex: 0,
    currentLetterIndex: 0,
    displayedText: '',
    isAnimating: false,
    currentStage: 'idle',
    currentPinyin: '',
    currentCandidates: [],
    progress: 0,
  });

  // 追踪上次的 committedText 长度，用于检测新的上屏文字
  const lastCommittedLengthRef = useRef(0);

  // 初始化 RIME
  useEffect(() => {
    console.log('[useTyping] RIME state - isReady:', rime.isReady, 'isInitializing:', rime.isInitializing);
    if (!rime.isReady && !rime.isInitializing) {
      console.log('[useTyping] Starting RIME initialization...');
      rime.initialize()
        .then(() => {
          console.log('[useTyping] RIME initialization successful!');
        })
        .catch(err => {
          console.error('[useTyping] Failed to initialize RIME:', err);
        });
    }
  }, [rime]);

  // 监听 RIME committedText 变化，处理文字上屏
  // 注意：我们忽略 RIME 实际上屏的内容，使用预定的文字
  useEffect(() => {
    const currentCommittedLength = rime.committedText.length;
    if (currentCommittedLength > lastCommittedLengthRef.current) {
      lastCommittedLengthRef.current = currentCommittedLength;

      setState(prev => {
        const currentSegment = prev.segments[prev.currentSegmentIndex];
        if (!currentSegment) {
          // 已经完成所有输入
          return prev;
        }

        // 使用预定的文字上屏（忽略 RIME 返回的内容）
        const textToDisplay = currentSegment.text;
        const newDisplayedText = prev.displayedText + textToDisplay;

        // 移动到下一个词段
        const nextIndex = prev.currentSegmentIndex + 1;
        const totalSegments = prev.segments.length;

        return {
          ...prev,
          displayedText: newDisplayedText,
          currentSegmentIndex: nextIndex,
          currentLetterIndex: 0,  // 重置字母索引
          currentPinyin: '',
          currentCandidates: [],
          currentStage: 'idle',
          isAnimating: false,
          progress: (nextIndex / totalSegments) * 100,
        };
      });

      // 清空 RIME 状态，准备下一个词的输入
      rime.reset();  // reset() 会清空 committedText
      // 延迟到下一帧重置计数器，确保 committedText 已被清空
      setTimeout(() => {
        lastCommittedLengthRef.current = 0;
      }, 0);
    }
  }, [rime.committedText]);

  // 监听 RIME preedit 和 candidates 变化，更新输入法UI
  useEffect(() => {
    setState(prev => ({
      ...prev,
      currentPinyin: rime.preedit,
      currentCandidates: rime.candidates,
      currentStage: rime.candidates.length > 0 ? 'candidates' : (rime.preedit ? 'typing' : prev.currentStage),
    }));
  }, [rime.preedit, rime.candidates]);

  // 辅助函数：在当前页查找目标词，返回候选词索引（1-9）或 -1
  // 接受 candidates 参数以避免状态同步延迟问题
  const findCandidateIndex = useCallback((targetText: string, candidates: string[]): number => {
    console.log(`[findCandidateIndex] 查找目标: "${targetText}" (Unicode: ${Array.from(targetText).map(c => 'U+' + c.charCodeAt(0).toString(16).toUpperCase()).join(' ')})`);
    console.log(`[findCandidateIndex] 候选词列表:`, candidates.map((c, i) => ({
      index: i + 1,
      text: c,
      unicode: Array.from(c).map(ch => 'U+' + ch.charCodeAt(0).toString(16).toUpperCase()).join(' '),
      match: c === targetText
    })));

    const index = candidates.findIndex(c => c === targetText);
    if (index !== -1 && index < 5) {
      // 找到了，返回按键索引（1-5）
      console.log(`[findCandidateIndex] ✓ 找到匹配，索引: ${index + 1}`);
      return index + 1;
    }
    console.log(`[findCandidateIndex] ✗ 未找到匹配`);
    return -1;
  }, []);

  // 辅助函数：翻页查找目标词
  const searchWithPagination = useCallback(async (targetText: string, wordSegment: WordSegment): Promise<number> => {
    let pagesSearched = 0;

    // 判断是否为单字：单字持续翻页直到找到，多字词最多翻3页
    const isSingleChar = wordSegment.chars && wordSegment.chars.length === 1;
    const maxPages = isSingleChar ? Infinity : 3;

    // 先检查当前页 - 使用 rime.candidates 获取最新数据
    let candidateIndex = findCandidateIndex(targetText, rime.candidates);
    if (candidateIndex !== -1) {
      console.log(`[Typing] 在当前页找到目标词 "${targetText}"，位置: ${candidateIndex}`);
      return candidateIndex;
    }

    // 翻页查找
    while (pagesSearched < maxPages && !rime.pageInfo.isLastPage) {
      console.log(`[Typing] 翻页查找 "${targetText}"，当前第 ${pagesSearched + 1} 页...`);

      // 翻页并获取新的候选词列表（直接返回，不依赖state更新）
      const newCandidates = await rime.changePage(true);

      // 添加延迟，让用户看到翻页过程
      await new Promise(resolve => setTimeout(resolve, 200));

      pagesSearched++;

      // 检查新页面 - 使用返回的新候选词数据
      candidateIndex = findCandidateIndex(targetText, newCandidates);
      if (candidateIndex !== -1) {
        console.log(`[Typing] 在第 ${pagesSearched + 1} 页找到 "${targetText}"，位置: ${candidateIndex}`);
        return candidateIndex;
      }
    }

    console.log(`[Typing] 翻了 ${pagesSearched} 页${rime.pageInfo.isLastPage ? '（已到最后一页）' : ''}，未找到 "${targetText}"`);
    return -1;
  }, [findCandidateIndex, rime]);

  // 处理按键 - 核心逻辑：忽略用户实际按键，使用预定的拼音
  const handleKeyPress = useCallback(async (key: string) => {
    if (!rime.isReady || state.isAnimating) {
      return;
    }

    const currentSegment = state.segments[state.currentSegmentIndex];
    if (!currentSegment) {
      console.log('[Typing] 已完成所有输入');
      return; // 已完成所有输入
    }

    // 如果当前词段是标点符号（pinyin 为空）
    if (currentSegment.pinyin === '') {
      // 直接上屏标点，进入下一个词段
      setState(prev => {
        const nextIndex = prev.currentSegmentIndex + 1;
        const totalSegments = prev.segments.length;
        return {
          ...prev,
          displayedText: prev.displayedText + currentSegment.text,
          currentSegmentIndex: nextIndex,
          currentLetterIndex: 0,
          progress: (nextIndex / totalSegments) * 100,
        };
      });
      return;
    }

    // 检查拼音是否已输入完毕
    if (state.currentLetterIndex >= currentSegment.pinyin.length) {
      // 拼音已完成，用户再按任意键 → 智能选择候选词
      console.log('[Typing] 拼音已完成，智能选择候选词');

      // 检查是否有候选词
      if (state.currentCandidates.length === 0) {
        console.warn('[Typing] 没有候选词，跳过');
        return;
      }

      setState(prev => ({ ...prev, isAnimating: true }));

      try {
        // 先在当前页查找目标词 - 使用 rime.candidates 获取最新数据
        let candidateIndex = findCandidateIndex(currentSegment.text, rime.candidates);

        if (candidateIndex === -1) {
          // 当前页没找到，开始翻页查找（单字会持续翻页，多字词最多翻3页）
          console.log(`[Typing] 当前页未找到 "${currentSegment.text}"，开始翻页查找...`);
          candidateIndex = await searchWithPagination(currentSegment.text, currentSegment);
        }

        if (candidateIndex !== -1) {
          // 找到了！选择该候选词
          console.log(`[Typing] ✓ 找到 "${currentSegment.text}"，位置: ${candidateIndex}`);
          await rime.processKey(String(candidateIndex));
        } else {
          // 翻页后仍未找到（极端情况），选择第一个候选词，让 RIME 自动处理拆分
          console.log(`[Typing] ⚠️ 未找到 "${currentSegment.text}"，选择第一个候选词，由 RIME 自动拆分`);
          await rime.processKey('1');
        }

        setState(prev => ({ ...prev, isAnimating: false }));
      } catch (error) {
        console.error('[Typing] Error selecting candidate:', error);
        setState(prev => ({ ...prev, isAnimating: false }));
      }
      return;
    }

    // 拼音未完成，继续输入下一个字母
    const nextLetter = currentSegment.pinyin[state.currentLetterIndex];
    console.log(`[Typing] 用户按键: ${key}, 实际输入: ${nextLetter}`);
    setState(prev => ({ ...prev, isAnimating: true }));

    try {
      // 发送预定的字母给 RIME（而不是用户按的键）
      await rime.processKey(nextLetter);

      // 更新字母索引
      setState(prev => ({
        ...prev,
        currentLetterIndex: prev.currentLetterIndex + 1,
        isAnimating: false,
      }));
    } catch (error) {
      console.error('[Typing] Error processing key:', error);
      setState(prev => ({ ...prev, isAnimating: false, currentStage: 'idle' }));
    }
  }, [rime, state.isAnimating, state.currentSegmentIndex, state.currentLetterIndex, state.segments, state.currentCandidates, findCandidateIndex, searchWithPagination]);

  // 重置
  const reset = useCallback(() => {
    setState({
      segments: novelSegments,
      currentSegmentIndex: 0,
      currentLetterIndex: 0,
      displayedText: '',
      isAnimating: false,
      currentStage: 'idle',
      currentPinyin: '',
      currentCandidates: [],
      progress: 0,
    });
    rime.reset();
    lastCommittedLengthRef.current = 0;
  }, [rime]);

  // 退格
  const handleBackspace = useCallback(async () => {
    if (state.isAnimating) {
      return;
    }

    // 如果有拼音在编辑中，删除拼音字母
    if (state.currentLetterIndex > 0) {
      console.log('[Typing] 退格：删除拼音字母');
      await rime.processKey('Backspace');

      // 更新字母索引
      setState(prev => ({
        ...prev,
        currentLetterIndex: Math.max(0, prev.currentLetterIndex - 1),
      }));
      return;
    }

    // 如果在词段开头，返回上一个词段
    if (state.currentSegmentIndex > 0) {
      console.log('[Typing] 退格：返回上一个词段，重新输入');
      const prevSegmentIndex = state.currentSegmentIndex - 1;
      const prevSegment = state.segments[prevSegmentIndex];

      setState(prev => ({
        ...prev,
        displayedText: prev.displayedText.slice(0, -prevSegment.text.length),
        currentSegmentIndex: prevSegmentIndex,
        currentLetterIndex: 0,  // 重新从头输入该词
        currentPinyin: '',
        currentCandidates: [],
        currentStage: 'idle',
      }));

      // 清空 RIME 状态
      rime.reset();
    }
  }, [state.isAnimating, state.currentLetterIndex, state.currentSegmentIndex, state.segments, rime]);

  // 监听键盘事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 快捷键：Ctrl/Cmd + R 重置
      if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        reset();
        return;
      }

      // 退格键
      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
        return;
      }

      // 空格键或数字键（选择候选词）
      if (e.key === ' ' || /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key);
        return;
      }

      // 字母键、数字键或任意字符 → 忽略实际按键，触发下一个预定字母的输入
      if (/^[a-z0-9]$/i.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key);
        return;
      }

      // 标点符号 → 也触发下一个预定字母/标点的输入
      if (/^[.,;:!?'"，。、；：！？""''（）【】《》…—]$/.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key);
        return;
      }

      // 其他字符键 → 统一触发输入
      if (e.key.length === 1) {
        e.preventDefault();
        handleKeyPress(e.key);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, handleBackspace, reset]);

  return {
    ...state,
    reset,
    rimeReady: rime.isReady,
    rimeError: rime.error,
  };
}
