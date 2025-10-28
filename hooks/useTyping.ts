'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRime } from './useRime';

export interface TypingState {
  targetText: string;         // 目标文本（要输入的小说内容）
  displayedText: string;      // 已显示的文本
  currentIndex: number;       // 当前要输入的字符索引
  isAnimating: boolean;       // 是否正在动画中
  currentStage: 'idle' | 'typing' | 'candidates' | 'committing';
  currentPinyin: string;      // 当前拼音（会逐字母增长）
  currentCandidates: string[]; // 当前候选词
  progress: number;           // 进度百分比
}

export function useTyping(novelContent: string) {
  const rime = useRime();

  const [state, setState] = useState<TypingState>({
    targetText: novelContent,
    displayedText: '',
    currentIndex: 0,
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
  useEffect(() => {
    const currentCommittedLength = rime.committedText.length;
    if (currentCommittedLength > lastCommittedLengthRef.current) {
      // 有新的上屏文字：提取新增部分并追加到 displayedText
      const newCommitted = rime.committedText.slice(lastCommittedLengthRef.current);
      lastCommittedLengthRef.current = currentCommittedLength;

      setState(prev => ({
        ...prev,
        displayedText: prev.displayedText + newCommitted,
        currentIndex: prev.currentIndex + newCommitted.length,
        currentPinyin: '',
        currentCandidates: [],
        currentStage: 'idle',
        isAnimating: false,
        progress: ((prev.currentIndex + newCommitted.length) / prev.targetText.length) * 100,
      }));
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

  // 获取下一个要输入的字符
  const getNextChar = useCallback((): string | null => {
    if (state.currentIndex >= state.targetText.length) {
      return null;
    }
    return state.targetText[state.currentIndex];
  }, [state.currentIndex, state.targetText]);

  // 判断字符是否需要输入法
  const needsIME = useCallback((char: string): boolean => {
    // 中文字符需要输入法
    return /[\u4e00-\u9fa5]/.test(char);
  }, []);

  // 处理按键
  const handleKeyPress = useCallback(async (key: string) => {
    if (!rime.isReady || state.isAnimating) {
      return;
    }

    const nextChar = getNextChar();
    if (!nextChar) {
      return; // 已输入完毕
    }

    // 如果是标点、空格、换行，直接上屏
    if (!needsIME(nextChar)) {
      setState(prev => ({
        ...prev,
        displayedText: prev.displayedText + nextChar,
        currentIndex: prev.currentIndex + 1,
        progress: ((prev.currentIndex + 1) / prev.targetText.length) * 100,
      }));
      return;
    }

    // 中文字符需要通过输入法
    setState(prev => ({ ...prev, isAnimating: true }));

    try {
      // 发送按键给 RIME（状态更新由 useEffect 自动处理）
      await rime.processKey(key);

      // 状态更新由 useEffect 自动完成
      setState(prev => ({ ...prev, isAnimating: false }));
    } catch (error) {
      console.error('Error processing key:', error);
      setState(prev => ({ ...prev, isAnimating: false, currentStage: 'idle' }));
    }
  }, [rime, state.isAnimating, state.displayedText, getNextChar, needsIME]);

  // 自动模拟输入（用于演示）
  const simulateTyping = useCallback(async () => {
    if (!rime.isReady || state.isAnimating) {
      return;
    }

    const nextChar = getNextChar();
    if (!nextChar) {
      return;
    }

    // 如果不需要输入法，直接显示
    if (!needsIME(nextChar)) {
      setState(prev => ({
        ...prev,
        displayedText: prev.displayedText + nextChar,
        currentIndex: prev.currentIndex + 1,
        progress: ((prev.currentIndex + 1) / prev.targetText.length) * 100,
      }));
      return;
    }

    // TODO: 实现自动模拟输入逻辑
    // 这需要知道正确的拼音，暂时留空
    console.log('Auto typing not implemented yet');
  }, [rime.isReady, state.isAnimating, getNextChar, needsIME]);

  // 重置
  const reset = useCallback(() => {
    setState({
      targetText: novelContent,
      displayedText: '',
      currentIndex: 0,
      isAnimating: false,
      currentStage: 'idle',
      currentPinyin: '',
      currentCandidates: [],
      progress: 0,
    });
    rime.reset();
  }, [novelContent, rime]);

  // 退格
  const handleBackspace = useCallback(() => {
    if (state.currentIndex === 0 || state.isAnimating) {
      return;
    }

    // 如果有拼音在编辑中，删除拼音
    if (state.currentPinyin) {
      rime.processKey('BackSpace');
      setState(prev => ({
        ...prev,
        currentPinyin: rime.preedit,
        currentCandidates: rime.candidates,
      }));
      return;
    }

    // 否则删除已显示的文字
    setState(prev => ({
      ...prev,
      displayedText: prev.displayedText.slice(0, -1),
      currentIndex: Math.max(0, prev.currentIndex - 1),
      progress: (Math.max(0, prev.currentIndex - 1) / prev.targetText.length) * 100,
    }));
  }, [state.currentIndex, state.isAnimating, state.currentPinyin, rime]);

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

      // 字母键
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key.toLowerCase());
        return;
      }

      // 回车键（可用于自动模拟）
      if (e.key === 'Enter') {
        e.preventDefault();
        simulateTyping();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, handleBackspace, reset, simulateTyping]);

  return {
    ...state,
    reset,
    rimeReady: rime.isReady,
    rimeError: rime.error,
  };
}
