// 小说内容 - 《边城》节选（沈从文）
// 使用 nodejieba 分词 + pinyin-pro 自动生成
// 生成时间: 10/28/2025, 2:02:36 PM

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
    "pinyin": "you",
    "text": "由",
    "chars": [
      {
        "pinyin": "you",
        "text": "由"
      }
    ]
  },
  {
    "pinyin": "sichuan",
    "text": "四川",
    "chars": [
      {
        "pinyin": "si",
        "text": "四"
      },
      {
        "pinyin": "chuan",
        "text": "川"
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
    "pinyin": "hunan",
    "text": "湖南",
    "chars": [
      {
        "pinyin": "hu",
        "text": "湖"
      },
      {
        "pinyin": "nan",
        "text": "南"
      }
    ]
  },
  {
    "pinyin": "qu",
    "text": "去",
    "chars": [
      {
        "pinyin": "qu",
        "text": "去"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "kao",
    "text": "靠",
    "chars": [
      {
        "pinyin": "kao",
        "text": "靠"
      }
    ]
  },
  {
    "pinyin": "dong",
    "text": "东",
    "chars": [
      {
        "pinyin": "dong",
        "text": "东"
      }
    ]
  },
  {
    "pinyin": "you",
    "text": "有",
    "chars": [
      {
        "pinyin": "you",
        "text": "有"
      }
    ]
  },
  {
    "pinyin": "yitiao",
    "text": "一条",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "tiao",
        "text": "条"
      }
    ]
  },
  {
    "pinyin": "guanlu",
    "text": "官路",
    "chars": [
      {
        "pinyin": "guan",
        "text": "官"
      },
      {
        "pinyin": "lu",
        "text": "路"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "zhe",
    "text": "这",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "这"
      }
    ]
  },
  {
    "pinyin": "guanlu",
    "text": "官路",
    "chars": [
      {
        "pinyin": "guan",
        "text": "官"
      },
      {
        "pinyin": "lu",
        "text": "路"
      }
    ]
  },
  {
    "pinyin": "jiangjin",
    "text": "将近",
    "chars": [
      {
        "pinyin": "jiang",
        "text": "将"
      },
      {
        "pinyin": "jin",
        "text": "近"
      }
    ]
  },
  {
    "pinyin": "xiangxi",
    "text": "湘西",
    "chars": [
      {
        "pinyin": "xiang",
        "text": "湘"
      },
      {
        "pinyin": "xi",
        "text": "西"
      }
    ]
  },
  {
    "pinyin": "bianjing",
    "text": "边境",
    "chars": [
      {
        "pinyin": "bian",
        "text": "边"
      },
      {
        "pinyin": "jing",
        "text": "境"
      }
    ]
  },
  {
    "pinyin": "dao",
    "text": "到",
    "chars": [
      {
        "pinyin": "dao",
        "text": "到"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "yige",
    "text": "一个",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "ge",
        "text": "个"
      }
    ]
  },
  {
    "pinyin": "difang",
    "text": "地方",
    "chars": [
      {
        "pinyin": "di",
        "text": "地"
      },
      {
        "pinyin": "fang",
        "text": "方"
      }
    ]
  },
  {
    "pinyin": "mingwei",
    "text": "名为",
    "chars": [
      {
        "pinyin": "ming",
        "text": "名"
      },
      {
        "pinyin": "wei",
        "text": "为"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "\"",
    "chars": []
  },
  {
    "pinyin": "cha",
    "text": "茶",
    "chars": [
      {
        "pinyin": "cha",
        "text": "茶"
      }
    ]
  },
  {
    "pinyin": "dong",
    "text": "峒",
    "chars": [
      {
        "pinyin": "dong",
        "text": "峒"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "\"",
    "chars": []
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "xiao",
    "text": "小",
    "chars": [
      {
        "pinyin": "xiao",
        "text": "小"
      }
    ]
  },
  {
    "pinyin": "shancheng",
    "text": "山城",
    "chars": [
      {
        "pinyin": "shan",
        "text": "山"
      },
      {
        "pinyin": "cheng",
        "text": "城"
      }
    ]
  },
  {
    "pinyin": "shi",
    "text": "时",
    "chars": [
      {
        "pinyin": "shi",
        "text": "时"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "you",
    "text": "有",
    "chars": [
      {
        "pinyin": "you",
        "text": "有"
      }
    ]
  },
  {
    "pinyin": "yi",
    "text": "一",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      }
    ]
  },
  {
    "pinyin": "xiaoxi",
    "text": "小溪",
    "chars": [
      {
        "pinyin": "xiao",
        "text": "小"
      },
      {
        "pinyin": "xi",
        "text": "溪"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "xibian",
    "text": "溪边",
    "chars": [
      {
        "pinyin": "xi",
        "text": "溪"
      },
      {
        "pinyin": "bian",
        "text": "边"
      }
    ]
  },
  {
    "pinyin": "you",
    "text": "有",
    "chars": [
      {
        "pinyin": "you",
        "text": "有"
      }
    ]
  },
  {
    "pinyin": "zuo",
    "text": "座",
    "chars": [
      {
        "pinyin": "zuo",
        "text": "座"
      }
    ]
  },
  {
    "pinyin": "baise",
    "text": "白色",
    "chars": [
      {
        "pinyin": "bai",
        "text": "白"
      },
      {
        "pinyin": "se",
        "text": "色"
      }
    ]
  },
  {
    "pinyin": "xiao",
    "text": "小",
    "chars": [
      {
        "pinyin": "xiao",
        "text": "小"
      }
    ]
  },
  {
    "pinyin": "ta",
    "text": "塔",
    "chars": [
      {
        "pinyin": "ta",
        "text": "塔"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "ta",
    "text": "塔",
    "chars": [
      {
        "pinyin": "ta",
        "text": "塔"
      }
    ]
  },
  {
    "pinyin": "xia",
    "text": "下",
    "chars": [
      {
        "pinyin": "xia",
        "text": "下"
      }
    ]
  },
  {
    "pinyin": "zhu",
    "text": "住",
    "chars": [
      {
        "pinyin": "zhu",
        "text": "住"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "yihu",
    "text": "一户",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "hu",
        "text": "户"
      }
    ]
  },
  {
    "pinyin": "dandu",
    "text": "单独",
    "chars": [
      {
        "pinyin": "dan",
        "text": "单"
      },
      {
        "pinyin": "du",
        "text": "独"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "renjia",
    "text": "人家",
    "chars": [
      {
        "pinyin": "ren",
        "text": "人"
      },
      {
        "pinyin": "jia",
        "text": "家"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "zhe",
    "text": "这",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "这"
      }
    ]
  },
  {
    "pinyin": "renjia",
    "text": "人家",
    "chars": [
      {
        "pinyin": "ren",
        "text": "人"
      },
      {
        "pinyin": "jia",
        "text": "家"
      }
    ]
  },
  {
    "pinyin": "zhi",
    "text": "只",
    "chars": [
      {
        "pinyin": "zhi",
        "text": "只"
      }
    ]
  },
  {
    "pinyin": "yige",
    "text": "一个",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "ge",
        "text": "个"
      }
    ]
  },
  {
    "pinyin": "laoren",
    "text": "老人",
    "chars": [
      {
        "pinyin": "lao",
        "text": "老"
      },
      {
        "pinyin": "ren",
        "text": "人"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "yige",
    "text": "一个",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "ge",
        "text": "个"
      }
    ]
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
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "yizhi",
    "text": "一只",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "zhi",
        "text": "只"
      }
    ]
  },
  {
    "pinyin": "huang",
    "text": "黄",
    "chars": [
      {
        "pinyin": "huang",
        "text": "黄"
      }
    ]
  },
  {
    "pinyin": "gou",
    "text": "狗",
    "chars": [
      {
        "pinyin": "gou",
        "text": "狗"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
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
    "pinyin": "xiaqu",
    "text": "下去",
    "chars": [
      {
        "pinyin": "xia",
        "text": "下"
      },
      {
        "pinyin": "qu",
        "text": "去"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "rao",
    "text": "绕",
    "chars": [
      {
        "pinyin": "rao",
        "text": "绕"
      }
    ]
  },
  {
    "pinyin": "shan",
    "text": "山",
    "chars": [
      {
        "pinyin": "shan",
        "text": "山"
      }
    ]
  },
  {
    "pinyin": "qu",
    "text": "岨",
    "chars": [
      {
        "pinyin": "qu",
        "text": "岨"
      }
    ]
  },
  {
    "pinyin": "liu",
    "text": "流",
    "chars": [
      {
        "pinyin": "liu",
        "text": "流"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "yue",
    "text": "约",
    "chars": [
      {
        "pinyin": "yue",
        "text": "约"
      }
    ]
  },
  {
    "pinyin": "sanli",
    "text": "三里",
    "chars": [
      {
        "pinyin": "san",
        "text": "三"
      },
      {
        "pinyin": "li",
        "text": "里"
      }
    ]
  },
  {
    "pinyin": "bian",
    "text": "便",
    "chars": [
      {
        "pinyin": "bian",
        "text": "便"
      }
    ]
  },
  {
    "pinyin": "huiru",
    "text": "汇入",
    "chars": [
      {
        "pinyin": "hui",
        "text": "汇"
      },
      {
        "pinyin": "ru",
        "text": "入"
      }
    ]
  },
  {
    "pinyin": "cha",
    "text": "茶",
    "chars": [
      {
        "pinyin": "cha",
        "text": "茶"
      }
    ]
  },
  {
    "pinyin": "dong",
    "text": "峒",
    "chars": [
      {
        "pinyin": "dong",
        "text": "峒"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "dahe",
    "text": "大河",
    "chars": [
      {
        "pinyin": "da",
        "text": "大"
      },
      {
        "pinyin": "he",
        "text": "河"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "renjia",
    "text": "人家",
    "chars": [
      {
        "pinyin": "ren",
        "text": "人"
      },
      {
        "pinyin": "jia",
        "text": "家"
      }
    ]
  },
  {
    "pinyin": "fangwu",
    "text": "房屋",
    "chars": [
      {
        "pinyin": "fang",
        "text": "房"
      },
      {
        "pinyin": "wu",
        "text": "屋"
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
    "pinyin": "nabian",
    "text": "那边",
    "chars": [
      {
        "pinyin": "na",
        "text": "那"
      },
      {
        "pinyin": "bian",
        "text": "边"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "dou",
    "text": "都",
    "chars": [
      {
        "pinyin": "dou",
        "text": "都"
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
    "pinyin": "anbian",
    "text": "岸边",
    "chars": [
      {
        "pinyin": "an",
        "text": "岸"
      },
      {
        "pinyin": "bian",
        "text": "边"
      }
    ]
  },
  {
    "pinyin": "shang",
    "text": "上",
    "chars": [
      {
        "pinyin": "shang",
        "text": "上"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "anbian",
    "text": "岸边",
    "chars": [
      {
        "pinyin": "an",
        "text": "岸"
      },
      {
        "pinyin": "bian",
        "text": "边"
      }
    ]
  },
  {
    "pinyin": "daochu",
    "text": "到处",
    "chars": [
      {
        "pinyin": "dao",
        "text": "到"
      },
      {
        "pinyin": "chu",
        "text": "处"
      }
    ]
  },
  {
    "pinyin": "shi",
    "text": "是",
    "chars": [
      {
        "pinyin": "shi",
        "text": "是"
      }
    ]
  },
  {
    "pinyin": "matou",
    "text": "码头",
    "chars": [
      {
        "pinyin": "ma",
        "text": "码"
      },
      {
        "pinyin": "tou",
        "text": "头"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "chengchuan",
    "text": "乘船",
    "chars": [
      {
        "pinyin": "cheng",
        "text": "乘"
      },
      {
        "pinyin": "chuan",
        "text": "船"
      }
    ]
  },
  {
    "pinyin": "shang",
    "text": "上",
    "chars": [
      {
        "pinyin": "shang",
        "text": "上"
      }
    ]
  },
  {
    "pinyin": "shui",
    "text": "水",
    "chars": [
      {
        "pinyin": "shui",
        "text": "水"
      }
    ]
  },
  {
    "pinyin": "huo",
    "text": "或",
    "chars": [
      {
        "pinyin": "huo",
        "text": "或"
      }
    ]
  },
  {
    "pinyin": "xiashui",
    "text": "下水",
    "chars": [
      {
        "pinyin": "xia",
        "text": "下"
      },
      {
        "pinyin": "shui",
        "text": "水"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "dou",
    "text": "都",
    "chars": [
      {
        "pinyin": "dou",
        "text": "都"
      }
    ]
  },
  {
    "pinyin": "bixu",
    "text": "必须",
    "chars": [
      {
        "pinyin": "bi",
        "text": "必"
      },
      {
        "pinyin": "xu",
        "text": "须"
      }
    ]
  },
  {
    "pinyin": "jingguo",
    "text": "经过",
    "chars": [
      {
        "pinyin": "jing",
        "text": "经"
      },
      {
        "pinyin": "guo",
        "text": "过"
      }
    ]
  },
  {
    "pinyin": "zhe",
    "text": "这",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "这"
      }
    ]
  },
  {
    "pinyin": "xiaoxiaode",
    "text": "小小的",
    "chars": [
      {
        "pinyin": "xiao",
        "text": "小"
      },
      {
        "pinyin": "xiao",
        "text": "小"
      },
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "dukou",
    "text": "渡口",
    "chars": [
      {
        "pinyin": "du",
        "text": "渡"
      },
      {
        "pinyin": "kou",
        "text": "口"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "lao",
    "text": "老",
    "chars": [
      {
        "pinyin": "lao",
        "text": "老"
      }
    ]
  },
  {
    "pinyin": "chuanfu",
    "text": "船夫",
    "chars": [
      {
        "pinyin": "chuan",
        "text": "船"
      },
      {
        "pinyin": "fu",
        "text": "夫"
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
    "pinyin": "zheli",
    "text": "这里",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "这"
      },
      {
        "pinyin": "li",
        "text": "里"
      }
    ]
  },
  {
    "pinyin": "cheng",
    "text": "撑",
    "chars": [
      {
        "pinyin": "cheng",
        "text": "撑"
      }
    ]
  },
  {
    "pinyin": "zhe",
    "text": "着",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "着"
      }
    ]
  },
  {
    "pinyin": "duchuan",
    "text": "渡船",
    "chars": [
      {
        "pinyin": "du",
        "text": "渡"
      },
      {
        "pinyin": "chuan",
        "text": "船"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "shou",
    "text": "守",
    "chars": [
      {
        "pinyin": "shou",
        "text": "守"
      }
    ]
  },
  {
    "pinyin": "zhe",
    "text": "着",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "着"
      }
    ]
  },
  {
    "pinyin": "zhege",
    "text": "这个",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "这"
      },
      {
        "pinyin": "ge",
        "text": "个"
      }
    ]
  },
  {
    "pinyin": "dutou",
    "text": "渡头",
    "chars": [
      {
        "pinyin": "du",
        "text": "渡"
      },
      {
        "pinyin": "tou",
        "text": "头"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "yijing",
    "text": "已经",
    "chars": [
      {
        "pinyin": "yi",
        "text": "已"
      },
      {
        "pinyin": "jing",
        "text": "经"
      }
    ]
  },
  {
    "pinyin": "wushinian",
    "text": "五十年",
    "chars": [
      {
        "pinyin": "wu",
        "text": "五"
      },
      {
        "pinyin": "shi",
        "text": "十"
      },
      {
        "pinyin": "nian",
        "text": "年"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "nianfuyinian",
    "text": "年复一年",
    "chars": [
      {
        "pinyin": "nian",
        "text": "年"
      },
      {
        "pinyin": "fu",
        "text": "复"
      },
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "nian",
        "text": "年"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "ta",
    "text": "他",
    "chars": [
      {
        "pinyin": "ta",
        "text": "他"
      }
    ]
  },
  {
    "pinyin": "songzou",
    "text": "送走",
    "chars": [
      {
        "pinyin": "song",
        "text": "送"
      },
      {
        "pinyin": "zou",
        "text": "走"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "wushu",
    "text": "无数",
    "chars": [
      {
        "pinyin": "wu",
        "text": "无"
      },
      {
        "pinyin": "shu",
        "text": "数"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "lüke",
    "text": "旅客",
    "chars": [
      {
        "pinyin": "lü",
        "text": "旅"
      },
      {
        "pinyin": "ke",
        "text": "客"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "dongtian",
    "text": "冬天",
    "chars": [
      {
        "pinyin": "dong",
        "text": "冬"
      },
      {
        "pinyin": "tian",
        "text": "天"
      }
    ]
  },
  {
    "pinyin": "shui",
    "text": "水",
    "chars": [
      {
        "pinyin": "shui",
        "text": "水"
      }
    ]
  },
  {
    "pinyin": "ku",
    "text": "枯",
    "chars": [
      {
        "pinyin": "ku",
        "text": "枯"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "chuan",
    "text": "船",
    "chars": [
      {
        "pinyin": "chuan",
        "text": "船"
      }
    ]
  },
  {
    "pinyin": "jiu",
    "text": "就",
    "chars": [
      {
        "pinyin": "jiu",
        "text": "就"
      }
    ]
  },
  {
    "pinyin": "geqian",
    "text": "搁浅",
    "chars": [
      {
        "pinyin": "ge",
        "text": "搁"
      },
      {
        "pinyin": "qian",
        "text": "浅"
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
    "pinyin": "nali",
    "text": "那里",
    "chars": [
      {
        "pinyin": "na",
        "text": "那"
      },
      {
        "pinyin": "li",
        "text": "里"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "lao",
    "text": "老",
    "chars": [
      {
        "pinyin": "lao",
        "text": "老"
      }
    ]
  },
  {
    "pinyin": "chuanfu",
    "text": "船夫",
    "chars": [
      {
        "pinyin": "chuan",
        "text": "船"
      },
      {
        "pinyin": "fu",
        "text": "夫"
      }
    ]
  },
  {
    "pinyin": "jiu",
    "text": "就",
    "chars": [
      {
        "pinyin": "jiu",
        "text": "就"
      }
    ]
  },
  {
    "pinyin": "he",
    "text": "和",
    "chars": [
      {
        "pinyin": "he",
        "text": "和"
      }
    ]
  },
  {
    "pinyin": "sunnüer",
    "text": "孙女儿",
    "chars": [
      {
        "pinyin": "sun",
        "text": "孙"
      },
      {
        "pinyin": "nü",
        "text": "女"
      },
      {
        "pinyin": "er",
        "text": "儿"
      }
    ]
  },
  {
    "pinyin": "shou",
    "text": "守",
    "chars": [
      {
        "pinyin": "shou",
        "text": "守"
      }
    ]
  },
  {
    "pinyin": "zhe",
    "text": "着",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "着"
      }
    ]
  },
  {
    "pinyin": "na",
    "text": "那",
    "chars": [
      {
        "pinyin": "na",
        "text": "那"
      }
    ]
  },
  {
    "pinyin": "pojiu",
    "text": "破旧",
    "chars": [
      {
        "pinyin": "po",
        "text": "破"
      },
      {
        "pinyin": "jiu",
        "text": "旧"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "fangwu",
    "text": "房屋",
    "chars": [
      {
        "pinyin": "fang",
        "text": "房"
      },
      {
        "pinyin": "wu",
        "text": "屋"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "chuntian",
    "text": "春天",
    "chars": [
      {
        "pinyin": "chun",
        "text": "春"
      },
      {
        "pinyin": "tian",
        "text": "天"
      }
    ]
  },
  {
    "pinyin": "lai",
    "text": "来",
    "chars": [
      {
        "pinyin": "lai",
        "text": "来"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "shui",
    "text": "水",
    "chars": [
      {
        "pinyin": "shui",
        "text": "水"
      }
    ]
  },
  {
    "pinyin": "zhang",
    "text": "涨",
    "chars": [
      {
        "pinyin": "zhang",
        "text": "涨"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "yiqie",
    "text": "一切",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "qie",
        "text": "切"
      }
    ]
  },
  {
    "pinyin": "you",
    "text": "又",
    "chars": [
      {
        "pinyin": "you",
        "text": "又"
      }
    ]
  },
  {
    "pinyin": "huifu",
    "text": "恢复",
    "chars": [
      {
        "pinyin": "hui",
        "text": "恢"
      },
      {
        "pinyin": "fu",
        "text": "复"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "shengji",
    "text": "生机",
    "chars": [
      {
        "pinyin": "sheng",
        "text": "生"
      },
      {
        "pinyin": "ji",
        "text": "机"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "duchuan",
    "text": "渡船",
    "chars": [
      {
        "pinyin": "du",
        "text": "渡"
      },
      {
        "pinyin": "chuan",
        "text": "船"
      }
    ]
  },
  {
    "pinyin": "you",
    "text": "又",
    "chars": [
      {
        "pinyin": "you",
        "text": "又"
      }
    ]
  },
  {
    "pinyin": "kaishi",
    "text": "开始",
    "chars": [
      {
        "pinyin": "kai",
        "text": "开"
      },
      {
        "pinyin": "shi",
        "text": "始"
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
    "pinyin": "xiliu",
    "text": "溪流",
    "chars": [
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
    "pinyin": "zhong",
    "text": "中",
    "chars": [
      {
        "pinyin": "zhong",
        "text": "中"
      }
    ]
  },
  {
    "pinyin": "chuansuo",
    "text": "穿梭",
    "chars": [
      {
        "pinyin": "chuan",
        "text": "穿"
      },
      {
        "pinyin": "suo",
        "text": "梭"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "laoren",
    "text": "老人",
    "chars": [
      {
        "pinyin": "lao",
        "text": "老"
      },
      {
        "pinyin": "ren",
        "text": "人"
      }
    ]
  },
  {
    "pinyin": "he",
    "text": "和",
    "chars": [
      {
        "pinyin": "he",
        "text": "和"
      }
    ]
  },
  {
    "pinyin": "sunnü",
    "text": "孙女",
    "chars": [
      {
        "pinyin": "sun",
        "text": "孙"
      },
      {
        "pinyin": "nü",
        "text": "女"
      }
    ]
  },
  {
    "pinyin": "you",
    "text": "又",
    "chars": [
      {
        "pinyin": "you",
        "text": "又"
      }
    ]
  },
  {
    "pinyin": "kaishi",
    "text": "开始",
    "chars": [
      {
        "pinyin": "kai",
        "text": "开"
      },
      {
        "pinyin": "shi",
        "text": "始"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "tamen",
    "text": "他们",
    "chars": [
      {
        "pinyin": "ta",
        "text": "他"
      },
      {
        "pinyin": "men",
        "text": "们"
      }
    ]
  },
  {
    "pinyin": "jiandan",
    "text": "简单",
    "chars": [
      {
        "pinyin": "jian",
        "text": "简"
      },
      {
        "pinyin": "dan",
        "text": "单"
      }
    ]
  },
  {
    "pinyin": "er",
    "text": "而",
    "chars": [
      {
        "pinyin": "er",
        "text": "而"
      }
    ]
  },
  {
    "pinyin": "pingjing",
    "text": "平静",
    "chars": [
      {
        "pinyin": "ping",
        "text": "平"
      },
      {
        "pinyin": "jing",
        "text": "静"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "shenghuo",
    "text": "生活",
    "chars": [
      {
        "pinyin": "sheng",
        "text": "生"
      },
      {
        "pinyin": "huo",
        "text": "活"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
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
    "pinyin": "mingjiao",
    "text": "名叫",
    "chars": [
      {
        "pinyin": "ming",
        "text": "名"
      },
      {
        "pinyin": "jiao",
        "text": "叫"
      }
    ]
  },
  {
    "pinyin": "cui",
    "text": "翠",
    "chars": [
      {
        "pinyin": "cui",
        "text": "翠"
      }
    ]
  },
  {
    "pinyin": "cui",
    "text": "翠",
    "chars": [
      {
        "pinyin": "cui",
        "text": "翠"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "shisisui",
    "text": "十四岁",
    "chars": [
      {
        "pinyin": "shi",
        "text": "十"
      },
      {
        "pinyin": "si",
        "text": "四"
      },
      {
        "pinyin": "sui",
        "text": "岁"
      }
    ]
  },
  {
    "pinyin": "shi",
    "text": "时",
    "chars": [
      {
        "pinyin": "shi",
        "text": "时"
      }
    ]
  },
  {
    "pinyin": "bian",
    "text": "便",
    "chars": [
      {
        "pinyin": "bian",
        "text": "便"
      }
    ]
  },
  {
    "pinyin": "shiqu",
    "text": "失去",
    "chars": [
      {
        "pinyin": "shi",
        "text": "失"
      },
      {
        "pinyin": "qu",
        "text": "去"
      }
    ]
  },
  {
    "pinyin": "liao",
    "text": "了",
    "chars": [
      {
        "pinyin": "liao",
        "text": "了"
      }
    ]
  },
  {
    "pinyin": "muqin",
    "text": "母亲",
    "chars": [
      {
        "pinyin": "mu",
        "text": "母"
      },
      {
        "pinyin": "qin",
        "text": "亲"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "rujin",
    "text": "如今",
    "chars": [
      {
        "pinyin": "ru",
        "text": "如"
      },
      {
        "pinyin": "jin",
        "text": "今"
      }
    ]
  },
  {
    "pinyin": "tong",
    "text": "同",
    "chars": [
      {
        "pinyin": "tong",
        "text": "同"
      }
    ]
  },
  {
    "pinyin": "zufu",
    "text": "祖父",
    "chars": [
      {
        "pinyin": "zu",
        "text": "祖"
      },
      {
        "pinyin": "fu",
        "text": "父"
      }
    ]
  },
  {
    "pinyin": "xiangyiweiming",
    "text": "相依为命",
    "chars": [
      {
        "pinyin": "xiang",
        "text": "相"
      },
      {
        "pinyin": "yi",
        "text": "依"
      },
      {
        "pinyin": "wei",
        "text": "为"
      },
      {
        "pinyin": "ming",
        "text": "命"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "zufu",
    "text": "祖父",
    "chars": [
      {
        "pinyin": "zu",
        "text": "祖"
      },
      {
        "pinyin": "fu",
        "text": "父"
      }
    ]
  },
  {
    "pinyin": "xinteng",
    "text": "心疼",
    "chars": [
      {
        "pinyin": "xin",
        "text": "心"
      },
      {
        "pinyin": "teng",
        "text": "疼"
      }
    ]
  },
  {
    "pinyin": "ta",
    "text": "她",
    "chars": [
      {
        "pinyin": "ta",
        "text": "她"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "suiran",
    "text": "虽然",
    "chars": [
      {
        "pinyin": "sui",
        "text": "虽"
      },
      {
        "pinyin": "ran",
        "text": "然"
      }
    ]
  },
  {
    "pinyin": "shenghuo",
    "text": "生活",
    "chars": [
      {
        "pinyin": "sheng",
        "text": "生"
      },
      {
        "pinyin": "huo",
        "text": "活"
      }
    ]
  },
  {
    "pinyin": "qingku",
    "text": "清苦",
    "chars": [
      {
        "pinyin": "qing",
        "text": "清"
      },
      {
        "pinyin": "ku",
        "text": "苦"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "que",
    "text": "却",
    "chars": [
      {
        "pinyin": "que",
        "text": "却"
      }
    ]
  },
  {
    "pinyin": "cong",
    "text": "从",
    "chars": [
      {
        "pinyin": "cong",
        "text": "从"
      }
    ]
  },
  {
    "pinyin": "burang",
    "text": "不让",
    "chars": [
      {
        "pinyin": "bu",
        "text": "不"
      },
      {
        "pinyin": "rang",
        "text": "让"
      }
    ]
  },
  {
    "pinyin": "ta",
    "text": "她",
    "chars": [
      {
        "pinyin": "ta",
        "text": "她"
      }
    ]
  },
  {
    "pinyin": "shou",
    "text": "受",
    "chars": [
      {
        "pinyin": "shou",
        "text": "受"
      }
    ]
  },
  {
    "pinyin": "yidian",
    "text": "一点",
    "chars": [
      {
        "pinyin": "yi",
        "text": "一"
      },
      {
        "pinyin": "dian",
        "text": "点"
      }
    ]
  },
  {
    "pinyin": "weiqu",
    "text": "委屈",
    "chars": [
      {
        "pinyin": "wei",
        "text": "委"
      },
      {
        "pinyin": "qu",
        "text": "屈"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "cui",
    "text": "翠",
    "chars": [
      {
        "pinyin": "cui",
        "text": "翠"
      }
    ]
  },
  {
    "pinyin": "cui",
    "text": "翠",
    "chars": [
      {
        "pinyin": "cui",
        "text": "翠"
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
    "pinyin": "feng",
    "text": "风",
    "chars": [
      {
        "pinyin": "feng",
        "text": "风"
      }
    ]
  },
  {
    "pinyin": "ri",
    "text": "日",
    "chars": [
      {
        "pinyin": "ri",
        "text": "日"
      }
    ]
  },
  {
    "pinyin": "lichang",
    "text": "里长",
    "chars": [
      {
        "pinyin": "li",
        "text": "里"
      },
      {
        "pinyin": "chang",
        "text": "长"
      }
    ]
  },
  {
    "pinyin": "yang",
    "text": "养",
    "chars": [
      {
        "pinyin": "yang",
        "text": "养"
      }
    ]
  },
  {
    "pinyin": "zhe",
    "text": "着",
    "chars": [
      {
        "pinyin": "zhe",
        "text": "着"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "ba",
    "text": "把",
    "chars": [
      {
        "pinyin": "ba",
        "text": "把"
      }
    ]
  },
  {
    "pinyin": "pifu",
    "text": "皮肤",
    "chars": [
      {
        "pinyin": "pi",
        "text": "皮"
      },
      {
        "pinyin": "fu",
        "text": "肤"
      }
    ]
  },
  {
    "pinyin": "shai",
    "text": "晒",
    "chars": [
      {
        "pinyin": "shai",
        "text": "晒"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "得",
    "chars": [
      {
        "pinyin": "de",
        "text": "得"
      }
    ]
  },
  {
    "pinyin": "heiheide",
    "text": "黑黑的",
    "chars": [
      {
        "pinyin": "hei",
        "text": "黑"
      },
      {
        "pinyin": "hei",
        "text": "黑"
      },
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "chumu",
    "text": "触目",
    "chars": [
      {
        "pinyin": "chu",
        "text": "触"
      },
      {
        "pinyin": "mu",
        "text": "目"
      }
    ]
  },
  {
    "pinyin": "wei",
    "text": "为",
    "chars": [
      {
        "pinyin": "wei",
        "text": "为"
      }
    ]
  },
  {
    "pinyin": "qingshanlüshui",
    "text": "青山绿水",
    "chars": [
      {
        "pinyin": "qing",
        "text": "青"
      },
      {
        "pinyin": "shan",
        "text": "山"
      },
      {
        "pinyin": "lü",
        "text": "绿"
      },
      {
        "pinyin": "shui",
        "text": "水"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "mouzi",
    "text": "眸子",
    "chars": [
      {
        "pinyin": "mou",
        "text": "眸"
      },
      {
        "pinyin": "zi",
        "text": "子"
      }
    ]
  },
  {
    "pinyin": "qingming",
    "text": "清明",
    "chars": [
      {
        "pinyin": "qing",
        "text": "清"
      },
      {
        "pinyin": "ming",
        "text": "明"
      }
    ]
  },
  {
    "pinyin": "ru",
    "text": "如",
    "chars": [
      {
        "pinyin": "ru",
        "text": "如"
      }
    ]
  },
  {
    "pinyin": "shuijing",
    "text": "水晶",
    "chars": [
      {
        "pinyin": "shui",
        "text": "水"
      },
      {
        "pinyin": "jing",
        "text": "晶"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "。",
    "chars": []
  },
  {
    "pinyin": "ta",
    "text": "她",
    "chars": [
      {
        "pinyin": "ta",
        "text": "她"
      }
    ]
  },
  {
    "pinyin": "congbu",
    "text": "从不",
    "chars": [
      {
        "pinyin": "cong",
        "text": "从"
      },
      {
        "pinyin": "bu",
        "text": "不"
      }
    ]
  },
  {
    "pinyin": "sisuo",
    "text": "思索",
    "chars": [
      {
        "pinyin": "si",
        "text": "思"
      },
      {
        "pinyin": "suo",
        "text": "索"
      }
    ]
  },
  {
    "pinyin": "shenme",
    "text": "什么",
    "chars": [
      {
        "pinyin": "shen",
        "text": "什"
      },
      {
        "pinyin": "me",
        "text": "么"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "ye",
    "text": "也",
    "chars": [
      {
        "pinyin": "ye",
        "text": "也"
      }
    ]
  },
  {
    "pinyin": "bu",
    "text": "不",
    "chars": [
      {
        "pinyin": "bu",
        "text": "不"
      }
    ]
  },
  {
    "pinyin": "youlü",
    "text": "忧虑",
    "chars": [
      {
        "pinyin": "you",
        "text": "忧"
      },
      {
        "pinyin": "lü",
        "text": "虑"
      }
    ]
  },
  {
    "pinyin": "shenme",
    "text": "什么",
    "chars": [
      {
        "pinyin": "shen",
        "text": "什"
      },
      {
        "pinyin": "me",
        "text": "么"
      }
    ]
  },
  {
    "pinyin": "",
    "text": "，",
    "chars": []
  },
  {
    "pinyin": "zhishi",
    "text": "只是",
    "chars": [
      {
        "pinyin": "zhi",
        "text": "只"
      },
      {
        "pinyin": "shi",
        "text": "是"
      }
    ]
  },
  {
    "pinyin": "suizhe",
    "text": "随着",
    "chars": [
      {
        "pinyin": "sui",
        "text": "随"
      },
      {
        "pinyin": "zhe",
        "text": "着"
      }
    ]
  },
  {
    "pinyin": "siji",
    "text": "四季",
    "chars": [
      {
        "pinyin": "si",
        "text": "四"
      },
      {
        "pinyin": "ji",
        "text": "季"
      }
    ]
  },
  {
    "pinyin": "de",
    "text": "的",
    "chars": [
      {
        "pinyin": "de",
        "text": "的"
      }
    ]
  },
  {
    "pinyin": "bianhuan",
    "text": "变换",
    "chars": [
      {
        "pinyin": "bian",
        "text": "变"
      },
      {
        "pinyin": "huan",
        "text": "换"
      }
    ]
  },
  {
    "pinyin": "er",
    "text": "而",
    "chars": [
      {
        "pinyin": "er",
        "text": "而"
      }
    ]
  },
  {
    "pinyin": "shengzhang",
    "text": "生长",
    "chars": [
      {
        "pinyin": "sheng",
        "text": "生"
      },
      {
        "pinyin": "chang",
        "text": "长"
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
  totalSegments: 268,
  totalCharacters: 391,
  totalPinyinLength: 1048,
};
