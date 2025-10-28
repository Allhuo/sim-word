// 小说内容 - 《边城》节选（沈从文）
// 使用 nodejieba 分词 + pinyin-pro 自动生成
// 生成时间: 10/28/2025, 5:07:50 PM

export interface CharSegment {
  pinyin: string;
  text: string;
}

export interface WordSegment {
  pinyin: string;  // 词的完整拼音
  text: string;    // 词的完整文字
  chars: CharSegment[];  // 字级别拆分
}

export const novelSegments: WordSegment[] = [
  {
    "pinyin": "xiaoxiliu",
    "text": "小溪流",
    "chars": [
      {
        "pinyin": "xiao",
        "text": "小"
      },
      {
        "pinyin": "xi",
        "text": "溪"
      },
      {
        "pinyin": "liu",
        "text": "流"
      }
    ]
  },
  {
    "pinyin": "guo",
    "text": "过",
    "chars": [
      {
        "pinyin": "guo",
        "text": "过"
      }
    ]
  },
  {
    "pinyin": "shanjian",
    "text": "山涧",
    "chars": [
      {
        "pinyin": "shan",
        "text": "山"
      },
      {
        "pinyin": "jian",
        "text": "涧"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "nühaizi",
    "text": "女孩子",
    "chars": [
      {
        "pinyin": "nü",
        "text": "女"
      },
      {
        "pinyin": "hai",
        "text": "孩"
      },
      {
        "pinyin": "zi",
        "text": "子"
      }
    ]
  },
  {
    "pinyin": "zai",
    "text": "在",
    "chars": [
      {
        "pinyin": "zai",
        "text": "在"
      }
    ]
  },
  {
    "pinyin": "hebian",
    "text": "河边",
    "chars": [
      {
        "pinyin": "he",
        "text": "河"
      },
      {
        "pinyin": "bian",
        "text": "边"
      }
    ]
  },
  {
    "pinyin": "wanshua",
    "text": "玩耍",
    "chars": [
      {
        "pinyin": "wan",
        "text": "玩"
      },
      {
        "pinyin": "shua",
        "text": "耍"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  }
];

// 统计信息
export const novelStats = {
  totalSegments: 9,
  totalCharacters: 16,
  totalPinyinLength: 43,
};
