/**
 * 从小说文本生成方案4格式的词段数据
 * 使用 nodejieba 分词 + pinyin-pro 获取拼音
 */

const nodejieba = require('nodejieba');
const { pinyin } = require('pinyin-pro');
const fs = require('fs');
const path = require('path');

// 小说文本（《边城》节选）
const novelText = `
由四川过湖南去，靠东有一条官路。这官路将近湘西边境到了一个地方名为"茶峒"的小山城时，有一小溪。溪边有座白色小塔，塔下住了一户单独的人家。这人家只一个老人，一个女孩子，一只黄狗。小溪流下去，绕山岨流，约三里便汇入茶峒的大河。人家房屋在那边，都在岸边上。岸边到处是码头，乘船上水或下水，都必须经过这小小的渡口。老船夫在这里撑着渡船，守着这个渡头，已经五十年了。年复一年，他送走了无数的旅客。冬天水枯了，船就搁浅在那里，老船夫就和孙女儿守着那破旧的房屋。春天来了，水涨了，一切又恢复了生机。渡船又开始在溪流中穿梭，老人和孙女又开始了他们简单而平静的生活。女孩子名叫翠翠，十四岁时便失去了母亲，如今同祖父相依为命。祖父心疼她，虽然生活清苦，却从不让她受一点委屈。翠翠在风日里长养着，把皮肤晒得黑黑的。触目为青山绿水，眸子清明如水晶。她从不思索什么，也不忧虑什么，只是随着四季的变换而生长。
`.trim();

/**
 * 获取词的拼音（去掉音调）
 */
function getWordPinyin(word) {
  const result = pinyin(word, {
    style: 'normal', // 不带音调
    toneType: 'none',
  });
  return result.replace(/\s+/g, ''); // 去掉空格
}

/**
 * 获取单个字的拼音
 */
function getCharPinyin(char) {
  const result = pinyin(char, {
    style: 'normal',
    toneType: 'none',
  });
  return result.trim();
}

/**
 * 生成方案4格式的词段
 */
function generateSegment(word) {
  // 标点符号特殊处理
  if (/^[，。、；：！？""''（）【】《》…—,.]$/.test(word)) {
    return {
      pinyin: '',
      text: word,
      chars: []
    };
  }

  // 获取词的完整拼音
  const fullPinyin = getWordPinyin(word);

  // 拆分为字级别
  const chars = word.split('').map(char => ({
    pinyin: getCharPinyin(char),
    text: char
  }));

  return {
    pinyin: fullPinyin,
    text: word,
    chars: chars
  };
}

/**
 * 主函数
 */
function main() {
  console.log('开始处理文本...');

  // 使用 jieba 分词
  const words = nodejieba.cut(novelText);
  console.log(`分词完成，共 ${words.length} 个词段`);

  // 生成词段数据
  const segments = words.map(word => generateSegment(word));

  // 统计信息
  const totalChars = segments.reduce((sum, seg) => sum + seg.text.length, 0);
  const totalPinyinLength = segments.reduce((sum, seg) => sum + seg.pinyin.length, 0);

  console.log(`总字符数: ${totalChars}`);
  console.log(`总拼音长度: ${totalPinyinLength}`);

  // 生成 TypeScript 文件
  const output = `// 小说内容 - 《边城》节选（沈从文）
// 使用 nodejieba 分词 + pinyin-pro 自动生成
// 生成时间: ${new Date().toLocaleString()}

export interface CharSegment {
  pinyin: string;
  text: string;
}

export interface WordSegment {
  pinyin: string;  // 词的完整拼音
  text: string;    // 词的完整文字
  chars: CharSegment[];  // 字级别拆分
}

export const novelSegments: WordSegment[] = ${JSON.stringify(segments, null, 2)};

// 统计信息
export const novelStats = {
  totalSegments: ${segments.length},
  totalCharacters: ${totalChars},
  totalPinyinLength: ${totalPinyinLength},
};
`;

  // 写入文件
  const outputPath = path.join(__dirname, '../data/novel-content.ts');

  // 备份原文件
  const backupPath = path.join(__dirname, '../data/novel-content.backup.ts');
  if (fs.existsSync(outputPath)) {
    fs.copyFileSync(outputPath, backupPath);
    console.log(`已备份原文件到: ${backupPath}`);
  }

  fs.writeFileSync(outputPath, output, 'utf-8');
  console.log(`✅ 生成完成: ${outputPath}`);
  console.log(`总词段数: ${segments.length}`);
  console.log(`总字符数: ${totalChars}`);
}

// 执行
main();
