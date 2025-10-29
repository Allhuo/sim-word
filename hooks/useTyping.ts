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
  isWaitingForCommit: boolean; // 是否正在等待上屏（RIME自动拆分后）
  currentSegmentCommitted: string; // 当前segment已上屏的文字（累积，用于跟随RIME的实际拆分）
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
    isWaitingForCommit: false,
    currentSegmentCommitted: '',
  });

  // 追踪上次的 committedText 长度，用于检测新的上屏文字
  const lastCommittedLengthRef = useRef(0);

  // 防止 React 并发渲染导致重复选择剩余部分
  const isSelectingRemainingRef = useRef(false);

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
  // 核心改变：使用 RIME 实际返回的文字，而非预定义文本
  useEffect(() => {
    const currentCommittedLength = rime.committedText.length;
    if (currentCommittedLength > lastCommittedLengthRef.current) {
      // 获取本次新上屏的文字
      const newCommittedChars = rime.committedText.slice(lastCommittedLengthRef.current);
      console.log(`[Typing] RIME 上屏新文字: "${newCommittedChars}"`);
      lastCommittedLengthRef.current = currentCommittedLength;

      setState(prev => {
        const currentSegment = prev.segments[prev.currentSegmentIndex];
        if (!currentSegment) {
          // 已经完成所有输入
          console.log('[Typing] 所有输入已完成');
          return prev;
        }

        // 累积本次上屏的文字到当前 segment
        const accumulatedText = prev.currentSegmentCommitted + newCommittedChars;
        console.log(`[Typing] 当前 segment "${currentSegment.text}" 已累积: "${accumulatedText}"`);

        // 检查是否完成当前 segment
        if (accumulatedText === currentSegment.text) {
          // ✅ 当前 segment 完整上屏，进入下一个 segment
          console.log(`[Typing] ✅ Segment "${currentSegment.text}" 完成，进入下一个`);

          const nextIndex = prev.currentSegmentIndex + 1;
          const totalSegments = prev.segments.length;

          // 清空 RIME 状态，准备下一个词的输入
          rime.reset();
          setTimeout(() => {
            lastCommittedLengthRef.current = 0;
          }, 0);

          return {
            ...prev,
            displayedText: prev.displayedText + accumulatedText,
            currentSegmentIndex: nextIndex,
            currentLetterIndex: 0,
            currentSegmentCommitted: '', // 重置累积文字
            currentPinyin: '',
            currentCandidates: [],
            currentStage: 'idle',
            isAnimating: false,
            progress: (nextIndex / totalSegments) * 100,
            isWaitingForCommit: false,
          };
        } else if (currentSegment.text.startsWith(accumulatedText)) {
          // ⏳ 部分上屏，继续当前 segment
          console.log(`[Typing] ⏳ Segment "${currentSegment.text}" 部分完成，已上屏 "${accumulatedText}"，RIME 已保留剩余拼音`);

          // 计算剩余文字
          const remainingText = currentSegment.text.slice(accumulatedText.length);
          console.log(`[Typing] 剩余文字: "${remainingText}"，当前 RIME candidates:`, rime.candidates);

          // 从 RIME 已返回的 candidates 中查找剩余文字
          const candidateIndex = rime.candidates.findIndex(c => c === remainingText);

          if (candidateIndex !== -1 && !isSelectingRemainingRef.current) {
            // 找到了！立即选择剩余部分
            console.log(`[Typing] ✓ 自动选择剩余部分 "${remainingText}"，位置: ${candidateIndex + 1}`);

            // 使用 ref 防止重复调用
            isSelectingRemainingRef.current = true;

            // 直接调用，不用 setTimeout
            rime.processKey(String(candidateIndex + 1)).then(() => {
              // 选择完成后重置 ref
              isSelectingRemainingRef.current = false;
            }).catch((error) => {
              console.error('[Typing] 选择剩余部分失败:', error);
              isSelectingRemainingRef.current = false;
            });
          } else if (candidateIndex === -1) {
            console.warn(`[Typing] ⚠️ 未在候选词中找到剩余文字 "${remainingText}"`);
          } else {
            console.log(`[Typing] 跳过重复选择（ref 保护）`);
          }

          // 计算已输入的拼音长度
          const pinyinLength = currentSegment.pinyin.replace(/\s/g, '').length;

          return {
            ...prev,
            displayedText: prev.displayedText + newCommittedChars, // 显示本次上屏的文字
            currentSegmentCommitted: accumulatedText, // 更新累积文字
            currentLetterIndex: pinyinLength, // 设置为完整长度（因为RIME保留了剩余拼音）
            currentPinyin: '',
            currentCandidates: [],
            currentStage: 'idle',
            isAnimating: false,
            isWaitingForCommit: true, // 等待剩余部分上屏
          };
        } else {
          // ❌ 累积的文字不匹配预期的 segment.text
          console.error(`[Typing] ❌ 错误：累积文字 "${accumulatedText}" 不是 segment "${currentSegment.text}" 的前缀`);
          console.error(`[Typing] 这可能是因为 RIME 返回了错误的文字，或者分词数据有误`);

          // 仍然显示 RIME 返回的文字，但标记为错误状态
          return {
            ...prev,
            displayedText: prev.displayedText + newCommittedChars,
            currentSegmentCommitted: accumulatedText,
            isAnimating: false,
            isWaitingForCommit: false,
          };
        }
      });
    }
  }, [rime.committedText]);

  // 监听 RIME preedit 和 candidates 变化，更新输入法UI
  useEffect(() => {
    setState(prev => {
      // 检测 preedit 长度变化：如果突然变短，说明有部分上屏（RIME自动拆分）
      // 此时需要重置 currentLetterIndex，以便继续输入剩余部分
      const preeditWithoutSpaces = rime.preedit.replace(/\s/g, '');
      const shouldResetIndex = prev.currentPinyin &&
                               preeditWithoutSpaces.length > 0 &&
                               preeditWithoutSpaces.length < prev.currentPinyin.replace(/\s/g, '').length;

      if (shouldResetIndex) {
        // RIME 自动拆分说明当前词已经部分上屏
        // 立即重置 currentLetterIndex 防止 handleKeyPress 用旧索引值触发智能选择
        console.log(`[Typing] 检测到 RIME 自动拆分：preedit 从 "${prev.currentPinyin}" 变为 "${rime.preedit}"，重置 currentLetterIndex`);
        return {
          ...prev,
          currentPinyin: rime.preedit,
          currentCandidates: rime.candidates,
          currentStage: rime.candidates.length > 0 ? 'candidates' : (rime.preedit ? 'typing' : prev.currentStage),
          currentLetterIndex: 0,  // 立即重置索引，防止 race condition
        };
      }

      return {
        ...prev,
        currentPinyin: rime.preedit,
        currentCandidates: rime.candidates,
        currentStage: rime.candidates.length > 0 ? 'candidates' : (rime.preedit ? 'typing' : prev.currentStage),
        // 不修改 isWaitingForCommit，保持原值
        // 该标志只在两个地方清除：1. 上屏后（committedText useEffect） 2. 用户重置
      };
    });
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

  // 辅助函数：翻页查找目标词（持续翻页直到找到或到最后一页）
  // 支持部分匹配，避免RIME拆字导致的死循环
  const searchWithPagination = useCallback(async (wordSegment: WordSegment): Promise<number> => {
    const targetText = wordSegment.text;
    let pagesSearched = 0;
    const MAX_PAGES = 50; // 设置最大翻页次数，防止死循环

    // 先检查当前页 - 使用 rime.candidates 获取最新数据
    let candidateIndex = findCandidateIndex(targetText, rime.candidates);
    if (candidateIndex !== -1) {
      console.log(`[Typing] 在当前页找到目标词 "${targetText}"，位置: ${candidateIndex}`);
      return candidateIndex;
    }

    // 安全检查：如果候选词列表为空，不要翻页
    if (rime.candidates.length === 0) {
      console.warn(`[Typing] ⚠️ 候选词列表为空，无法翻页查找 "${targetText}"`);
      return -1;
    }

    // 持续翻页查找，直到找到或到最后一页
    while (!rime.pageInfo.isLastPage && pagesSearched < MAX_PAGES) {
      console.log(`[Typing] 翻页查找 "${targetText}"，当前第 ${pagesSearched + 1} 页...`);

      // 翻页并获取新的候选词列表（直接返回，不依赖state更新）
      const newCandidates = await rime.changePage(true);

      // 添加延迟，让用户看到翻页过程
      await new Promise(resolve => setTimeout(resolve, 200));

      pagesSearched++;

      // 安全检查：如果翻页后返回空列表或异常结果（如 "="），停止翻页
      if (newCandidates.length === 0 || newCandidates[0] === '=') {
        console.warn(`[Typing] ⚠️ 翻页返回异常结果，停止翻页`);
        break;
      }

      // 1. 先检查完整词
      candidateIndex = findCandidateIndex(targetText, newCandidates);
      if (candidateIndex !== -1) {
        console.log(`[Typing] 在第 ${pagesSearched + 1} 页找到完整词 "${targetText}"，位置: ${candidateIndex}`);
        return candidateIndex;
      }

      // 2. ⭐ 新增：检查部分匹配（从长到短），复用小溪流逻辑
      if (wordSegment.chars && wordSegment.chars.length > 1) {
        for (let len = wordSegment.chars.length - 1; len >= 1; len--) {
          const partialText = wordSegment.chars.slice(0, len).map(c => c.text).join('');
          candidateIndex = findCandidateIndex(partialText, newCandidates);

          if (candidateIndex !== -1) {
            console.log(`[Typing] ✓ 在第 ${pagesSearched + 1} 页找到部分匹配 "${partialText}"（${len}字），位置: ${candidateIndex}，RIME 将保留剩余拼音`);

            // 立即选择部分匹配，processKey 会同步返回新的候选词列表
            const updatedCandidates = await rime.processKey(String(candidateIndex));
            console.log(`[Typing] 已选择部分匹配 "${partialText}"，RIME 返回新候选词:`, updatedCandidates);

            // 计算剩余文字
            const remainingText = wordSegment.chars.slice(len).map(c => c.text).join('');
            console.log(`[Typing] 剩余文字: "${remainingText}"`);

            // 在新候选词列表中查找剩余文字（不依赖 React state）
            const remainingIndex = updatedCandidates.findIndex(c => c === remainingText);

            if (remainingIndex !== -1 && !isSelectingRemainingRef.current) {
              console.log(`[Typing] ✓ 找到剩余部分 "${remainingText}"，数组索引: ${remainingIndex}，按键: ${remainingIndex + 1}`);
              isSelectingRemainingRef.current = true;

              await rime.processKey(String(remainingIndex + 1)).then(() => {
                isSelectingRemainingRef.current = false;
              }).catch((error) => {
                console.error('[Typing] 选择剩余部分失败:', error);
                isSelectingRemainingRef.current = false;
              });
            } else if (remainingIndex === -1) {
              console.warn(`[Typing] ⚠️ 未在候选词中找到剩余文字 "${remainingText}"`);
            }

            // 部分匹配已处理完成，返回成功标记
            return candidateIndex;
          }
        }
      }
    }

    if (pagesSearched >= MAX_PAGES) {
      console.warn(`[Typing] ⚠️ 已翻页 ${MAX_PAGES} 次，达到上限，停止查找 "${targetText}"`);
    } else {
      console.log(`[Typing] 翻了 ${pagesSearched} 页${rime.pageInfo.isLastPage ? '（已到最后一页）' : ''}，未找到 "${targetText}"`);
    }
    return -1;
  }, [findCandidateIndex, rime, isSelectingRemainingRef]);

  // 递进式查找：优先检查第一页的部分匹配，避免翻页导致 RIME 拆分变化
  const searchWithProgressiveFallback = useCallback(async (wordSegment: WordSegment): Promise<number> => {
    console.log(`[Typing] ========== 开始递进式查找 "${wordSegment.text}" ==========`);

    // 策略A: 先在当前页（第一页）按优先级检查所有可能的匹配
    console.log(`[Typing] 步骤1: 在当前页检查所有可能的匹配（避免翻页导致拆分变化）`);

    // 1.1 检查完整词
    let candidateIndex = findCandidateIndex(wordSegment.text, rime.candidates);
    if (candidateIndex !== -1) {
      console.log(`[Typing] ✓ 在当前页找到完整词 "${wordSegment.text}"，位置: ${candidateIndex}`);
      return candidateIndex;
    }

    // 1.2 如果当前页没有完整词，检查部分匹配（从长到短）
    if (wordSegment.chars && wordSegment.chars.length > 1) {
      for (let len = wordSegment.chars.length - 1; len >= 1; len--) {
        const partialText = wordSegment.chars.slice(0, len).map(c => c.text).join('');
        candidateIndex = findCandidateIndex(partialText, rime.candidates);
        if (candidateIndex !== -1) {
          console.log(`[Typing] ✓ 在当前页找到部分匹配 "${partialText}"（${len}字），位置: ${candidateIndex}，RIME 将保留剩余拼音`);

          // 立即选择部分匹配，processKey 会同步返回新的候选词列表
          const newCandidates = await rime.processKey(String(candidateIndex));
          console.log(`[Typing] 已选择部分匹配 "${partialText}"，RIME 返回新候选词:`, newCandidates);

          // 计算剩余文字
          const remainingText = wordSegment.chars.slice(len).map(c => c.text).join('');
          console.log(`[Typing] 剩余文字: "${remainingText}"`);

          // 在新候选词列表中查找剩余文字（不依赖 React state）
          const remainingIndex = newCandidates.findIndex(c => c === remainingText);

          if (remainingIndex !== -1 && !isSelectingRemainingRef.current) {
            console.log(`[Typing] ✓ 找到剩余部分 "${remainingText}"，数组索引: ${remainingIndex}，按键: ${remainingIndex + 1}`);
            isSelectingRemainingRef.current = true;

            await rime.processKey(String(remainingIndex + 1)).then(() => {
              isSelectingRemainingRef.current = false;
            }).catch((error) => {
              console.error('[Typing] 选择剩余部分失败:', error);
              isSelectingRemainingRef.current = false;
            });
          } else if (remainingIndex === -1) {
            console.warn(`[Typing] ⚠️ 未在候选词中找到剩余文字 "${remainingText}"`);
          }

          return candidateIndex;
        }
      }
    }

    // 策略B: 如果当前页完全没有任何匹配，才翻页查找（支持部分匹配）
    console.log(`[Typing] 步骤2: 当前页无匹配，翻页查找 "${wordSegment.text}"（支持部分匹配）`);
    candidateIndex = await searchWithPagination(wordSegment);
    if (candidateIndex !== -1) {
      console.log(`[Typing] ✓ 翻页后找到匹配 "${wordSegment.text}"`);
      return candidateIndex;
    }

    // 策略C: 翻页后仍未找到完整词，在当前页检查部分匹配（可能RIME返回了单字）
    console.log(`[Typing] 步骤3: 翻页后未找到完整词，检查当前页的部分匹配`);
    if (wordSegment.chars && wordSegment.chars.length > 1) {
      for (let len = wordSegment.chars.length - 1; len >= 1; len--) {
        const partialText = wordSegment.chars.slice(0, len).map(c => c.text).join('');
        candidateIndex = findCandidateIndex(partialText, rime.candidates);
        if (candidateIndex !== -1) {
          console.log(`[Typing] ✓ 翻页后在当前页找到部分匹配 "${partialText}"（${len}字），位置: ${candidateIndex}`);

          // 立即选择部分匹配，processKey 会同步返回新的候选词列表
          const newCandidates = await rime.processKey(String(candidateIndex));
          console.log(`[Typing] 已选择部分匹配 "${partialText}"，RIME 返回新候选词:`, newCandidates);

          // 计算剩余文字
          const remainingText = wordSegment.chars.slice(len).map(c => c.text).join('');
          console.log(`[Typing] 剩余文字: "${remainingText}"`);

          // 在新候选词列表中查找剩余文字（不依赖 React state）
          const remainingIndex = newCandidates.findIndex(c => c === remainingText);

          if (remainingIndex !== -1 && !isSelectingRemainingRef.current) {
            console.log(`[Typing] ✓ 找到剩余部分 "${remainingText}"，数组索引: ${remainingIndex}，按键: ${remainingIndex + 1}`);
            isSelectingRemainingRef.current = true;

            await rime.processKey(String(remainingIndex + 1)).then(() => {
              isSelectingRemainingRef.current = false;
            }).catch((error) => {
              console.error('[Typing] 选择剩余部分失败:', error);
              isSelectingRemainingRef.current = false;
            });
          } else if (remainingIndex === -1) {
            console.warn(`[Typing] ⚠️ 未在候选词中找到剩余文字 "${remainingText}"`);
          }

          return candidateIndex;
        }
      }
    }

    // 策略D: 所有策略都失败
    console.error(`[Typing] ⚠️ 递进式查找失败: "${wordSegment.text}" 及其部分组合都未找到`);
    return -1;
  }, [findCandidateIndex, searchWithPagination, rime]);

  // 处理按键 - 核心逻辑：忽略用户实际按键，使用预定的拼音
  const handleKeyPress = useCallback(async (key: string) => {
    if (!rime.isReady || state.isAnimating) {
      return;
    }

    // 如果在等待上屏，忽略所有按键输入（防止死锁）
    if (state.isWaitingForCommit) {
      console.log('[Typing] 正在等待上屏，忽略按键');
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
    // 但要排除RIME自动拆分的情况（preedit从长变短，说明部分已上屏）
    const preeditWithoutSpaces = rime.preedit.replace(/\s/g, '');
    const prevPreeditWithoutSpaces = state.currentPinyin.replace(/\s/g, '');
    const isFullyTyped = state.currentLetterIndex >= currentSegment.pinyin.length;
    // 正确的自动拆分检测：preedit是否从长变短
    const isAutoSplit = state.currentPinyin &&
                        preeditWithoutSpaces.length > 0 &&
                        preeditWithoutSpaces.length < prevPreeditWithoutSpaces.length;

    console.log(`[Typing Debug] currentLetterIndex=${state.currentLetterIndex}, pinyin="${currentSegment.pinyin}", pinyin.length=${currentSegment.pinyin.length}, preedit="${rime.preedit}", prevPreedit="${state.currentPinyin}", isFullyTyped=${isFullyTyped}, isAutoSplit=${isAutoSplit}, isWaitingForCommit=${state.isWaitingForCommit}, currentSegmentCommitted="${state.currentSegmentCommitted}"`);

    if (isFullyTyped && !isAutoSplit && !state.isWaitingForCommit && state.currentSegmentCommitted === '') {
      // 拼音已完成、未自动拆分、不在等待上屏、且未部分上屏，智能选择候选词
      console.log('[Typing] 拼音已完成，智能选择候选词');

      // 双重检查：防止状态未更新导致的重复触发
      if (state.isAnimating) {
        console.warn('[Typing] 正在处理中，忽略重复触发');
        return;
      }

      // 检查是否有候选词
      if (state.currentCandidates.length === 0) {
        console.warn('[Typing] 没有候选词，跳过');
        return;
      }

      // 检查 RIME 的候选词列表（更可靠）
      if (rime.candidates.length === 0) {
        console.warn('[Typing] RIME 候选词列表为空，跳过');
        return;
      }

      setState(prev => ({ ...prev, isAnimating: true }));

      try {
        // 使用递进式查找：完整词 → 部分词 → 单字
        const candidateIndex = await searchWithProgressiveFallback(currentSegment);

        if (candidateIndex !== -1) {
          // 找到了！选择该候选词（可能是完整词，也可能是部分词）
          console.log(`[Typing] ✓ 选择候选词，位置: ${candidateIndex}`);
          await rime.processKey(String(candidateIndex));
        } else {
          // 理论上不应该到这里，因为单字必定能找到
          console.error(`[Typing] ⚠️ 递进式查找完全失败，这不应该发生`);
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
  }, [rime, state.isAnimating, state.currentSegmentIndex, state.currentLetterIndex, state.segments, state.currentCandidates, searchWithProgressiveFallback]);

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
      isWaitingForCommit: false,
      currentSegmentCommitted: '',
    });
    rime.reset();
    lastCommittedLengthRef.current = 0;
    isSelectingRemainingRef.current = false;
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

      // 先清空 RIME 输入缓冲区（避免残留字母）
      await rime.clearComposition();
      console.log('[Typing] 已清空 RIME 缓冲区');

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
