// 保留旧类型以兼容（可选）
export interface TextSegment {
  text: string;      // 显示的文本内容，如 "你好" 或 "\n"
  pinyin: string;    // 对应的拼音，如 "ni hao"
  type: 'text' | 'punctuation' | 'space' | 'newline';  // 文本类型
  candidates?: string[];  // 可选的候选词列表
}

// 新的简化数据结构
export interface NovelData {
  title: string;
  content: string;  // 纯文本内容，不需要预设拼音
  segments?: TextSegment[];  // 可选，向后兼容
}
