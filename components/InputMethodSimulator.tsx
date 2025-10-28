'use client';

interface InputMethodSimulatorProps {
  pinyin: string;
  candidates: string[];
  stage: 'idle' | 'typing' | 'candidates' | 'committing';
}

export default function InputMethodSimulator({ pinyin, candidates, stage }: InputMethodSimulatorProps) {
  if (stage === 'idle' || stage === 'committing') {
    return null;
  }

  return (
    <span className="inline-block relative">
      {/* 拼音显示（带下划线） - 会逐字母增长 */}
      {stage === 'typing' && pinyin && (
        <span className="border-b-2 border-dashed border-blue-400 px-1 bg-blue-50 text-blue-900">
          {pinyin}
        </span>
      )}

      {/* 候选框 - 显示拼音和候选词 */}
      {stage === 'candidates' && candidates.length > 0 && (
        <>
          <span className="border-b-2 border-dashed border-blue-400 px-1 bg-blue-50 text-blue-900">
            {pinyin}
          </span>
          <span className="absolute left-0 top-7 bg-white border border-gray-300 shadow-xl rounded-md z-10 min-w-[140px] overflow-hidden">
            {candidates.slice(0, 5).map((candidate, index) => (
              <div
                key={index}
                className={`px-3 py-2 text-sm ${
                  index === 0
                    ? 'bg-blue-500 text-white font-medium'
                    : 'text-gray-700'
                } ${index !== candidates.slice(0, 5).length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <span className={`mr-2 ${index === 0 ? 'text-blue-100' : 'text-gray-400'}`}>
                  {index + 1}.
                </span>
                {candidate}
              </div>
            ))}
          </span>
        </>
      )}
    </span>
  );
}
