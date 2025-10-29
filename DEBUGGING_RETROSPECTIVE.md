# RIME 自动拆分问题调试复盘

## 问题概述

**期望行为：**
- 用户输入 `xiaoxiliu`（9个字母）
- 期望得到 `小溪流`（3个汉字）
- RIME 自动拆分为 `小溪`（2字）+ `流`（1字）
- 系统应自动选择剩余的"流"字完成输入

**实际问题：**
- 无法正确上屏"流"字，出现各种错误：空状态、重复文字、错误选择等

---

## 调试时间线

### 尝试 1：使用 clearComposition 清空 RIME 缓冲区
**日期：** 初期
**思路：** "小溪"上屏后清空 RIME，让用户重新输入"流"的拼音

**实现：**
```typescript
// 清空 RIME 状态，让用户重新输入剩余拼音
rime.clearComposition();
```

**结果：** ❌ 失败
- RIME 返回 `{state: 3}` 空状态
- 剩余拼音丢失，无法继续输入
- 用户反馈："流字不用选？？你现在到底在改什么啊"

**根本问题：** 误解了需求，用户期望**自动选择**，而非**重新输入**

---

### 尝试 2：利用 RIME 自动保留剩余拼音
**思路：** 移除 clearComposition，依赖 RIME 自动保留 "liu" 拼音

**实现：**
```typescript
// 使用 setTimeout 等待 RIME 状态更新
setTimeout(() => {
  // 从 rime.candidates 中找到"流"并选择
  const candidateIndex = rime.candidates.findIndex(c => c === remainingText);
  rime.processKey(String(candidateIndex + 1));
}, 100);
```

**结果：** ❌ 部分失败
- React 18 并发渲染导致 setTimeout 执行两次
- 第二次调用时返回空状态

**根本问题：** 未考虑 React 并发渲染特性

---

### 尝试 3：添加 ref 防止并发
**思路：** 使用 `useRef` 标记正在执行，防止重复调用

**实现：**
```typescript
const isSelectingRemainingRef = useRef(false);

if (!isSelectingRemainingRef.current) {
  isSelectingRemainingRef.current = true;
  // 选择逻辑...
}
```

**结果：** ❌ 新问题出现
- 上屏了 "小溪小溪流" 而非 "小溪流"
- 出现文字重复

**日志分析：**
```
[useRime] ✅ 检测到 head 字段变化，部分上屏: "小溪"
[useRime] 更新后 committedText: "小溪"
// ... 后来
[useRime] 完全上屏 (committed): "小溪流"
[useRime] 更新后 committedText: "小溪小溪流"  // ❌ 重复了！
```

**根本问题：** 误解了 RIME 的 `head` 字段含义

---

### 关键洞察：理解 head vs committed

**用户的关键提问：**
> "所以我们第一次不应该将他的完成的前半词提前上屏对吗？"

**RIME 字段含义：**

| 字段 | 含义 | 是否累加到 committedText |
|------|------|------------------------|
| `head` | 中间状态，部分确认的文字 | ❌ **不应该** |
| `committed` | 真正上屏的文字 | ✅ **应该** |

**示例：**
```javascript
// 选择 "小溪" 后
{
  head: "小溪",      // 中间状态
  body: "liu",       // 剩余拼音
  candidates: ["刘", "留", "六", "6️⃣", "流"]
}

// 选择 "流" 后
{
  committed: "小溪流"  // 完整上屏
}
```

**如果累加 head：**
- committedText = "" + "小溪" = "小溪"
- committedText = "小溪" + "小溪流" = "小溪小溪流" ❌

**正确做法：**
- head 状态：只更新 preedit 和 candidates，不更新 committedText
- committed 返回时：一次性累加完整文字

---

### 尝试 4：移除 head 字段累加
**思路：** head 不累加，只有 committed 才累加

**实现：**
```typescript
// useRime.ts
if ('head' in result && result.head && result.head !== prev.lastHead) {
  newState.lastHead = result.head;
  // ❌ 移除：newState.committedText = prev.committedText + result.head;
  newState.preedit = result.body || '';
  newState.candidates = result.candidates?.map(c => c.text) || [];
  return newState;
}
```

**结果：** ❌ 新问题
- 重复文字问题解决 ✅
- 但 committedText useEffect 不再触发
- useTyping.ts 中的自动选择逻辑变成死代码

**根本问题：** 逻辑放错了位置，依赖了不应该触发的 effect

---

### 尝试 5：移动逻辑到 smart selection
**思路：** 在 `searchWithProgressiveFallback` 中直接处理部分匹配

**实现：**
```typescript
// 找到部分匹配 "小溪"
const candidateIndex = findCandidateIndex(partialText, rime.candidates);
if (candidateIndex !== -1) {
  // 选择 "小溪"
  await rime.processKey(String(candidateIndex));  // ❌ 索引错误

  // 等待状态更新
  await new Promise(resolve => setTimeout(resolve, 100));

  // 查找 "流"
  const remainingIndex = rime.candidates.findIndex(c => c === remainingText);
  await rime.processKey(String(remainingIndex));  // ❌ 索引错误
}
```

**结果：** ❌ 索引转换错误
- `findCandidateIndex` 返回 **1-based** 按键编号（1-5）
- 找到 "小溪" 在索引 3，应该传 "4"，但错误地传了 "3"
- 结果选中了 "小西" 而非 "小溪"

**日志证据：**
```
[findCandidateIndex] ✓ 找到匹配，索引: 3    // 这是 1-based！
[useRime] Processing key: 3                   // ❌ 错误！应该是 4
[useRime] RIME result: head='小西'            // 选错了
```

**根本问题：** 混淆了 `findCandidateIndex` 的返回值含义

---

### 尝试 6：移除错误的 +1
**思路：** `findCandidateIndex` 已经返回 1-based，不需要再 +1

**实现：**
```typescript
const candidateIndex = findCandidateIndex(partialText, rime.candidates);
await rime.processKey(String(candidateIndex));  // ✅ 不再 +1
```

**结果：** ❌ 仍有问题
- "小溪" 选择正确 ✅
- 但 "流" 选择错误，上屏了 "六" ❌

**日志分析：**
```
[Typing] 已选择部分匹配 "小溪"，等待 RIME 状态更新...
[useRime] ✅ 检测到 head 字段变化: "小溪"
[useRime] head 中间状态，preedit: "liu"，candidates: 5 个

// 100ms 后
[Typing] 剩余文字: "流"，当前 candidates: ['消息刘', '消息', '小溪', '小西', '小喜']
[Typing] ⚠️ 未在候选词中找到剩余文字 "流"
```

**问题发现：**
- RIME 返回的新候选词是：`['刘', '留', '六', '6️⃣', '流']`
- 但 `rime.candidates` 读取到的是旧值：`['消息刘', '消息', '小溪', '小西', '小喜']`
- React state 更新是**异步**的，100ms 不够！

**根本问题：** 依赖 React state 的异步更新，时机不可控

---

### 最终修复：使用 processKey 返回值
**关键发现：** `processKey` 会**同步返回**新的候选词列表！

**useRime.ts:199**
```typescript
// 立即返回新的候选词列表（同步），不等待setState完成
return newCandidates;
```

**最终实现：**
```typescript
// 1. 选择 "小溪"，同步获取新候选词
const newCandidates = await rime.processKey(String(candidateIndex));
console.log('RIME 返回新候选词:', newCandidates);
// ['刘', '留', '六', '6️⃣', '流']

// 2. 直接在返回值中查找 "流"（不依赖 React state）
const remainingIndex = newCandidates.findIndex(c => c === remainingText);
// remainingIndex = 4 (数组索引，0-based)

// 3. 选择 "流"（数组索引 +1 = RIME 按键编号）
await rime.processKey(String(remainingIndex + 1));
// processKey('5') → 选择第5个候选词 → "流" ✅
```

**结果：** ✅ 完全成功！
- 不依赖 React state 异步更新
- 不需要 setTimeout 等待
- 索引转换正确

---

## 根本原因分析

### 1. 对 RIME API 的理解错误

| 误解 | 正确理解 |
|------|----------|
| `head` 是部分上屏 | `head` 是中间状态，不应累加 |
| `processKey` 只触发操作 | `processKey` 会同步返回新候选词 |
| 需要等待 state 更新 | 应直接使用返回值 |

### 2. React 状态管理的陷阱

**问题模式：**
```typescript
// ❌ 错误模式
await rime.processKey(key);           // 触发 setState
await new Promise(r => setTimeout(r, 100));  // 等待"更新"
const candidates = rime.candidates;   // 可能是旧值！
```

**原因：**
- `setState` 是异步的，批量更新
- React 18 并发渲染可能延迟更新
- 等待时间不可控，100ms、200ms 都不保险

**正确模式：**
```typescript
// ✅ 正确模式
const newCandidates = await rime.processKey(key);  // 同步返回
// 直接使用 newCandidates，不依赖 state
```

### 3. 索引转换的混淆

**两种索引系统：**

| 类型 | 范围 | 使用场景 |
|------|------|----------|
| 数组索引 (0-based) | 0-4 | JavaScript `findIndex` |
| RIME 按键 (1-based) | 1-5 | `processKey('1')` 到 `processKey('5')` |

**混淆点：**
- `findCandidateIndex` 函数内部已经做了 +1，返回 1-based
- 直接使用 `array.findIndex` 返回 0-based，需要手动 +1

**解决方案：**
- 统一注释标注返回值类型
- 在调用 `processKey` 前明确转换

---

## 调试方法的不足

### 1. 日志不够详细
**初期日志：**
```typescript
console.log('找到候选词，位置:', index);
```

**改进后：**
```typescript
console.log(`✓ 找到剩余部分 "${text}"，数组索引: ${index}，按键: ${index + 1}`);
console.log('RIME 返回新候选词:', newCandidates);
```

### 2. 未充分阅读源码
- 直到很晚才发现 `processKey` 有返回值
- 应该一开始就仔细阅读 useRime.ts:199

### 3. 未建立完整的心智模型
**应该早期建立的模型：**
```
用户输入 → processKey → RIME 处理 → 返回结果
                                   ↓
                            ┌──────┴──────┐
                            ↓             ↓
                    同步返回值     异步 setState
                    （立即可用）    （延迟更新）
```

---

## 经验教训

### ✅ 应该做的

1. **充分理解第三方 API**
   - 阅读文档和源码
   - 理解每个字段的准确含义
   - 了解同步/异步行为

2. **警惕 React 异步陷阱**
   - 避免在异步流程中依赖 state
   - 优先使用函数返回值
   - 使用 ref 处理并发问题

3. **索引转换要明确**
   - 注释标注 0-based / 1-based
   - 转换时机要清晰
   - 日志输出转换前后的值

4. **详细的调试日志**
   - 输出关键变量的值
   - 标注数据来源（state / 返回值）
   - 使用 emoji 标记成功/失败

### ❌ 不应该做的

1. **盲目尝试**
   - 没有完全理解就修改
   - 用 setTimeout 掩盖异步问题
   - 叠加多个"修复"导致复杂度爆炸

2. **过度依赖 state**
   - 忽略函数返回值
   - 用等待时间"猜测"更新完成

3. **忽略用户反馈**
   - 用户说"流字不用选"是关键提示
   - 应该立即调整方向

---

## 最终方案总结

**核心原则：**
1. **使用同步数据源**：`processKey` 返回值 > React state
2. **正确理解 RIME 字段**：`head` ≠ committed
3. **明确索引转换**：数组索引 +1 = RIME 按键

**代码模式：**
```typescript
// 1. 选择部分匹配，获取新候选词
const newCandidates = await rime.processKey(String(candidateIndex));

// 2. 在新候选词中查找剩余文字
const remainingIndex = newCandidates.findIndex(c => c === remainingText);

// 3. 选择剩余文字（索引 +1）
await rime.processKey(String(remainingIndex + 1));
```

**结果：**
- ✅ 输入 "xiaoxiliu" → 正确上屏 "小溪流"
- ✅ 无重复文字
- ✅ 无需等待
- ✅ 索引正确

---

## 参考

- **关键文件：**
  - `hooks/useRime.ts` - RIME API 封装
  - `hooks/useTyping.ts` - 输入逻辑

- **关键 commit：** 6fe8244

- **调试时长：** 约 2 小时，10+ 次尝试

---

**日期：** 2025-10-29
**问题：** RIME 自动拆分后剩余文字选择错误
**最终状态：** ✅ 已解决
