/**
 * 从小说文本生成方案4格式的词段数据
 * 使用 nodejieba 分词 + pinyin-pro 获取拼音
 */

const nodejieba = require('nodejieba');
const { pinyin } = require('pinyin-pro');
const fs = require('fs');
const path = require('path');

// 小说文本 - 恐怖故事《镜中人》
const novelText = `
小溪流过山涧。黑暗的走廊里，似乎有什么东西在蠕动。林晓搬进新公寓的第一天，就注意到了那面古怪的镜子。

这是一栋有着八十年历史的老建筑，位于城市最偏僻的角落。房东是个六十多岁的老太太，带她看房时一直沉默寡言，只在临走前突然抓住她的手，用浑浊的眼睛盯着她说："千万别在午夜照镜子。"

林晓以为老太太只是迷信，笑着点了点头。这套一室一厅的公寓虽然老旧，但租金便宜，对刚毕业的她来说正合适。

那面镜子挂在卧室的墙上，镜框是深色的木头，雕刻着精美却又诡异的花纹。镜面很干净，反射出的影像却总让人觉得有些不对劲，仿佛镜中的世界比现实慢了半拍。

第一个星期，林晓忙着布置新家，倒也没多想。直到那个周五的晚上，她加班到深夜才回家。洗完澡，她站在镜子前吹头发，不经意间看了一眼墙上的钟——十一点五十八分。

突然，她在镜子里看到身后的门开了一条缝。林晓猛地转身，门却是紧闭的。她以为是自己太累看花了眼，继续吹头发。但镜子里的那道门缝依然存在，而且正在慢慢变宽。

一种莫名的恐惧涌上心头。林晓关掉吹风机，房间陷入了死寂。她盯着镜子，镜中的门已经完全打开，黑暗的走廊里，似乎有什么东西在蠕动。

午夜十二点的钟声响起。

镜子里突然出现了一个人影。那是一个穿着白色睡衣的女人，长发遮住了脸，正站在门口一动不动。林晓的心脏几乎停止了跳动，她想尖叫，喉咙却发不出声音。

更恐怖的是，那个女人开始慢慢走进房间。她的动作僵硬而诡异，就像提线木偶一样。林晓终于找回了自己的声音，尖叫着冲出了卧室。

她躲在客厅的沙发后面，浑身颤抖。几分钟后，什么也没有发生。林晓小心翼翼地探出头，卧室的门还开着，里面一片寂静。她鼓起勇气走回去，镜子里已经恢复正常，只有她惊恐的脸倒映其中。

第二天，林晓去找房东。老太太听完她的描述，脸色变得惨白："你看到她了？"

"你知道镜子里的人？"林晓急切地问。

老太太沉默了很久，才缓缓开口："三十年前，这间房子住着一对姐妹。姐姐叫林静，妹妹叫林月。有一天晚上，妹妹发现姐姐不见了，房间里只剩下那面镜子。从那以后，每到午夜，就会有人在镜子里看到一个穿白衣的女人。"

"那个女人是林静吗？"林晓问。

老太太摇了摇头："没人知道。但所有看到她的人，都会在七天后消失。"

林晓感到一阵眩晕。"什么意思？"

"她会来找你。"老太太的声音像从遥远的地方传来，"镜子是一扇门，你看到她的时候，她也看到了你。"

林晓不愿意相信这些，但接下来的几天，怪事接连发生。白天，她能在玻璃窗、水面、甚至手机屏幕上瞥见那个白衣女人的影子。晚上，她不敢照镜子，甚至用布把所有镜面都遮了起来。

第五天晚上，林晓被噩梦惊醒。她梦见自己走进了镜子里的世界，那里的一切都是反的，空气中弥漫着腐朽的味道。走廊尽头有一扇门，门上写着：回家。

她推开门，看到了另一个自己，正站在原来的房间里，露出诡异的笑容。

惊醒后，林晓发现自己坐在镜子前，手里拿着吹风机。她明明记得睡前把吹风机收起来了。更可怕的是，镜子上出现了一行用水汽写的字：还剩两天。

林晓彻底崩溃了。她冲出公寓，在朋友家住了一晚。但第二天早上醒来，她发现自己又回到了那个房间，躺在自己的床上。朋友打来电话，说她根本没去过她家。

第七天到了。

林晓没有睡觉，她坐在客厅里，打开了所有的灯。午夜慢慢逼近，她能听到自己急促的心跳声。十一点五十分，电灯突然全部熄灭了。

黑暗中，她听到卧室里传来了声音——吹风机的嗡嗡声。

林晓僵在原地。卧室的门缓缓打开，微弱的月光照进来，她看到镜子正发出淡淡的蓝光。镜子里，那个白衣女人正站在里面，朝她招手。

不知为什么，林晓站了起来，一步步走向镜子。她的意识在挣扎，身体却不受控制。当她走到镜子前，终于看清了女人的脸——那是她自己的脸，只是表情冰冷而陌生。

镜中的"她"伸出手，抓住了林晓的手腕。一股冰冷的力量将她拉向镜面。林晓想要挣扎，却发现自己的身体正在变得虚幻。她看着自己的手臂慢慢穿过镜面，就像穿过水面一样。

就在这时，她突然想起了什么。林静和林月是姐妹，但只有林静消失了。那么林月呢？

答案在她脑海中闪现——林月就是现在的房东，那个老太太。

她拼尽全力大喊："林月！你杀了你姐姐！"

镜中的女人突然停止了动作。她的表情开始扭曲，发出凄厉的尖叫。镜面出现了裂纹，越来越多，最后轰然碎裂。

林晓摔倒在地上，浑身湿透。等她爬起来时，天已经亮了。镜子碎了一地，在碎片中，她看到了一些泛黄的照片和一本日记。

日记是林月写的。三十年前的那个夜晚，姐妹俩因为遗产问题大吵了一架。争执中，林月失手推倒了姐姐，林静的头撞在镜子上，当场死亡。林月惊慌失措，把姐姐的尸体藏在了镜子后面的墙里，对外说姐姐失踪了。

从那以后，林静的鬼魂就困在镜子里，每七年会出来寻找一个和她相似的人，试图用那人的身体复活。林晓是第四个受害者。

警察赶到时，在墙里找到了林静的遗骸。林月也承认了当年的罪行。

林晓搬出了那栋公寓，但她再也不敢照镜子了。因为有时候，她会在镜子的边缘看到一个模糊的影子，正对她微笑。

有些东西，一旦看见，就永远无法忘记。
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
  const output = `// 小说内容 - 恐怖故事《镜中人》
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
