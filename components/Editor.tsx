'use client';

import { useTyping } from '@/hooks/useTyping';
import { demoNovel } from '@/data/novel';
import InputMethodSimulator from './InputMethodSimulator';
import Toolbar from './Toolbar';

export default function Editor() {
  const typing = useTyping(demoNovel.content);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 text-white px-4 py-2 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="white" strokeWidth="1" fill="none" />
          </svg>
          <span className="font-medium">{demoNovel.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs bg-white/20 px-3 py-1 rounded-full">
            进度: {typing.progress.toFixed(1)}%
          </div>
          <button
            onClick={typing.reset}
            className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded transition-colors"
          >
            重置
          </button>
        </div>
      </div>

      {/* 工具栏 */}
      <Toolbar />

      {/* 编辑区域 */}
      <div className="flex-1 overflow-auto bg-gray-200 py-8">
        {/* A4 纸张容器 */}
        <div
          className="mx-auto bg-white relative"
          style={{
            width: '21cm',
            minHeight: '29.7cm',
            boxShadow: '0 0 10px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)',
            padding: '2.54cm',
            marginBottom: '2cm'
          }}
        >
          {/* 文本内容区域 */}
          <div
            className="text-gray-900"
            style={{
              fontSize: '16px',
              fontFamily: "'Songti SC', 'STSong', 'SimSun', 'Source Han Serif SC', serif",
              lineHeight: '2',
              textAlign: 'justify'
            }}
          >
            <div className="whitespace-pre-wrap">
              {/* 已显示的文本 */}
              {typing.displayedText}

              {/* 输入法模拟器（拼音和候选框） */}
              <InputMethodSimulator
                pinyin={typing.currentPinyin}
                candidates={typing.currentCandidates}
                stage={typing.currentStage}
              />

              {/* 光标 */}
              {typing.currentStage === 'idle' && (
                <span className="inline-block w-0.5 h-6 bg-black cursor-blink align-middle ml-0.5"></span>
              )}
            </div>
          </div>

          {/* 页码（在底部） */}
          <div className="absolute bottom-8 left-0 right-0 text-center text-gray-400 text-sm">
            - 1 -
          </div>

          {/* RIME 初始化状态 */}
          {!typing.rimeReady && (
            <div className="absolute top-8 left-8 text-sm text-gray-700 bg-blue-50 px-4 py-3 rounded-lg border-2 border-blue-300 shadow-lg max-w-xs">
              <div className="font-semibold mb-2 text-blue-900 flex items-center gap-2">
                <span className="text-lg">⏳</span>
                <span>正在加载输入法引擎...</span>
              </div>
              <div className="text-xs text-gray-600">
                正在初始化 RIME WASM，请稍候...
              </div>
            </div>
          )}

          {/* RIME 错误提示 */}
          {typing.rimeError && (
            <div className="absolute top-8 left-8 text-sm text-gray-700 bg-red-50 px-4 py-3 rounded-lg border-2 border-red-300 shadow-lg max-w-xs">
              <div className="font-semibold mb-2 text-red-900 flex items-center gap-2">
                <span className="text-lg">❌</span>
                <span>初始化失败</span>
              </div>
              <div className="text-xs text-gray-600">
                {typing.rimeError}
              </div>
            </div>
          )}


          {/* 完成提示 */}
          {typing.currentIndex === demoNovel.content.length && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center bg-gradient-to-br from-green-50 to-emerald-50 px-8 py-6 rounded-xl border-2 border-green-300 shadow-2xl">
              <div className="text-4xl mb-3">🎉</div>
              <div className="text-xl font-bold text-green-800 mb-2">恭喜完成！</div>
              <div className="text-sm text-gray-600 mb-5">你已经"手打"完成了整篇小说</div>
              <button
                onClick={typing.reset}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2.5 rounded-lg hover:from-green-700 hover:to-emerald-700 text-sm font-medium shadow-md transition-all"
              >
                再来一次
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
