# Remotion 信息图视频 SOP

> 13 段独立 Scene · 配音同步字幕 · 锚点动效 · Editorial 设计 · 一键渲染

---

## 适用场景

**给定**：13 段话术文稿 + 13 段配音 .mp3
**产出**：22-25 MB / 1920×1080 / 384s 信息图视频（h264 + aac）
**技术栈**：Remotion 4.x + React 18 + TypeScript

**为什么不用 HF/Remotion/HyperFrames**：
- ❌ HyperFrames v0.7.x：stage 切换黑屏 bug 无法根治
- ❌ 手写 HTML + ffmpeg：丢动效、丢字幕同步、丢交互
- ✅ Remotion：每帧 React 渲染 + Sequence 自动串联 + Audio 嵌入

---

## 项目结构

```
/tmp/agent-trust-remotion/
├── src/
│   ├── index.tsx           # 入口 registerRoot(RemotionRoot)
│   ├── Root.tsx            # Composition 定义（id, durationInFrames, fps）
│   ├── _root_helper.tsx    # Root 组件：13 个 Sequence + Audio
│   ├── _layout.tsx         # Stage/TopBar/BotBar/SubtitleBar/FadeUp/PopIn/SlideIn/...
│   ├── scenes/
│   │   ├── index.ts        # 13 个 Scene 组件的数组
│   │   └── S00.tsx ~ S12.tsx  # 每段独立组件
│   ├── scene_config.json   # 每段的内容配置（eyebrow, headline, bars...）
│   ├── subtitles.json      # 字幕按句切分的时间戳
│   ├── timeline.json       # 13 段时间线（start, duration）
│   └── text.json           # 13 段文本内容
├── public/audio/           # 13 段配音 .mp3（命名为 s00.mp3 ~ s12.mp3）
├── out/                    # 渲染输出
└── package.json
```

---

## 数据生成流程

### Step 1: 配音生成

```bash
# 用 Edge TTS（rate=-15% 让语音更稳重）
for sid in s00 s01 s02 ... s12; do
  edge-tts --voice zh-CN-YunyangNeural \
    --rate=-15% \
    --text "$text" \
    --write-media public/audio/${sid}.mp3
done
```

### Step 2: 时间线生成（来自配音实测时长）

```python
# timeline.json 字段：
{
  "segments": [
    {"id": "s00", "start": 0.0,   "duration": 9.7,  "name": "..."},
    {"id": "s01", "start": 9.7,   "duration": 15.5, "name": "..."},
    ...
  ]
}
```

### Step 3: 字幕按句切分

```python
import re, json

for seg in text['segments']:
    sentences = re.split(r'(?<=[。！？])', seg['text'])
    # 按字数比例分配 measured_duration
```

**输出**：subtitles.json（每段 3-10 句 + start/end 时间）

### Step 4: 内容配置（scene_config.json）

每段独立定义：
```json
{
  "id": "s00",
  "eyebrow": "AGENT TRUST 2026",
  "headline": "从能回答",
  "subhead": "走向能负责",
  "tagline": "...",
  "bars": [...]  // S02 用
}
```

---

## 关键架构设计

### A. Stage 组件 — 严格分区

**核心原则**：每个 Scene 元素必须落在固定分区，**不允许重叠**。

```
┌─────────────────────────────┐ ← 0
│ TopBar (36-92px)            │
├─────────────────────────────┤ ← 120
│                             │
│  主体区 (130-870, 740px高)  │ ← children
│                             │
├─────────────────────────────┤ ← 870
│ SubtitleBar (75-185px 底)   │ ← 当前播放的字幕
├─────────────────────────────┤ ← 990
│ BotBar (32-62px 底)         │
└─────────────────────────────┘ ← 1080
```

```tsx
// _layout.tsx 核心
export const Stage: React.FC<{segIndex, segId, startTime, eyebrow, children}> = ...
  <AbsoluteFill>
    <TopBar segIndex eyebrow />              // 顶部 36-92
    <div top:120 left:100 right:100 bottom:220>{children}</div>  // 主体
    <SubtitleBar segId startTime />          // 底部 75-185
    <BotBar segIndex />                      // 底部 32-62
  </AbsoluteFill>
```

**优势**：children 只需要管 130-870 区间内的布局，**永远不和字幕/页眉/页脚冲突**。

### B. SubtitleBar — 纯字幕，跟配音同步

```tsx
export const SubtitleBar: React.FC<{segId, startTime}> = ({segId, startTime}) => {
  const frame = useCurrentFrame();
  const currentTime = startTime + frame / 30;  // 段内偏移 + 段起时间
  const segSubs = subtitles[segId] || [];
  const idx = segSubs.findIndex(s => currentTime >= s.start && currentTime < s.end);
  if (idx < 0) return null;
  return <SubtitleLine text={segSubs[idx].text} active={true} />;
};
```

**关键点**：
- `useCurrentFrame()` 在 Sequence 内是**段内偏移**（从 0 开始）
- `startTime` 是**全局时间**（从 0 累计）
- 所以 `currentTime = startTime + frame/30` = **全局时间**

### C. 锚点动效 — 元素按话术顺序弹出

**核心模式**：从话术中找到"按顺序"提到的元素，配音说到第 N 个时弹出第 N 个。

```tsx
// 示例：s04 六笔收购
const acquires = [
  { buyer: 'Anthropic', delay: 150 },   // 配音第一笔时弹出
  { buyer: 'OpenAI',    delay: 280 },   // 第二笔时弹出
  { buyer: 'Cloudflare', delay: 410 },
  ...
];

{acquires.map(a => <PopIn delay={a.delay}><Card data={a} /></PopIn>)}
```

**delay 怎么算**：
1. 找到这段话术里第 N 个元素被提到的**全局时间** `t_n`
2. 段内相对帧 = `(t_n - segment.start) * 30`

**常用 PopIn / SlideIn 模式**：
- 列表逐条：`delay = leftStart + i * 22`（每条 22 帧 = 0.7s 间隔）
- 左右两列对话：左列 `delay = leftStart + i * 22`，右列 `delay = rightStart + i * 22`
- 单点强调：`delay = mentionTime`（直接对齐配音里说这个词的时刻）

### D. 元素动效工具集（_layout.tsx）

| 组件 | 用途 | 示例 |
|---|---|---|
| `FadeUp` | 元素从下淡入（基础入场） | `<FadeUp delay={8}>...</FadeUp>` |
| `PopIn` | spring 弹出（带 scale） | `<PopIn delay={20} damping={12}>...</PopIn>` |
| `SlideIn` | spring 滑入（左/右/上/下） | `<SlideIn delay={15} from="left">...</SlideIn>` |
| `DrawLine` | 横线从 0 增长 | `<DrawLine delay={20} width={1100} />` |
| `ScaleX` | 元素从左向右"画"出来 | `<ScaleX delay={20}><Card /></ScaleX>` |
| `CountUp` | 数字 0→N 滚动 | `<CountUp to={2026} delay={40} />` |

### E. Editorial 设计风格

```js
const PAPER = '#F5F0E8';   // 米白底色
const INK = '#1a1a1a';     // 深灰文字
const BLOOD = '#C53F3F';   // 红色强调（杨的品牌色）
const PEACH = '#E8A598';   // 桃色 hero 装饰
const MUTED = '#6b6b6b';  // 副文字
const RULE = '#d9d2c4';   // 边线
```

**字体**：`Helvetica Neue / Inter / PingFang SC / Source Han Sans CN`

**禁用**：
- ❌ emoji 图标
- ❌ 对称卡片网格
- ❌ 金色（"黄了吧唧的"）
- ❌ 中式装饰（卷轴、水墨）

---

## 渲染流程

```bash
# 1. 安装依赖
npm install

# 2. 单帧测试（验证 Scene 不报错）
npx remotion render src/index.tsx AgentTrust out/test.mp4 --frames=0-30

# 3. 全量渲染
npx remotion render src/index.tsx AgentTrust out/final.mp4 --concurrency=8

# 输出：out/final.mp4（22-25 MB / 384.6s）
```

---

## 致命陷阱（必看）

### 🔴 陷阱 1: `Scene 组件未解构 segId/startTime` → ReferenceError

**症状**：单 Scene 测试 OK，但全量渲染在 frame=1000+ 报错
**原因**：JSX 引用 `segId` 但 props 解构没写 → ReferenceError
**解决**：
```tsx
// ✅ 正确
export const S05: React.FC<{segIndex, segId?, text?, startTime?, segDuration?}> = 
  ({segIndex, segId, startTime}) => { ... }

// ❌ 错误（漏解构）
export const S05: React.FC<...> = ({segIndex}) => { ... }
```

### 🔴 陷阱 2: Stage 旧签名残留 `subtitleText={...}` → React #130

**症状**：webpack bundle 失败或全量渲染挂
**原因**：新 Stage 不再接受 subtitleText/subtitleHighlight/charStartFrame/charPerWord
**解决**：所有 Scene 必须用新签名
```bash
# 批量清理
sed -i 's/ subtitleText={[^}]*}//g; s/ subtitleHighlight={[^}]*}//g; s/ charStartFrame={[^}]*}//g; s/ charPerWord={[^}]*}//g' src/scenes/*.tsx
```

### 🔴 陷阱 3: JSON 路径写错 → "Module not found"

**症状**：`Error: Can't resolve './subtitles.json'`
**原因**：subtitles.json 在 `src/`，Scene 在 `src/scenes/`，相对路径是 `../subtitles.json`
**解决**：
```tsx
// ✅ 在 src/scenes/_layout.tsx 中
import subtitles from '../subtitles.json';
```

### 🔴 陷阱 4: scenes/index.ts 引用了不存在的组件名

**症状**：React error #130 "Element type is invalid"
**原因**：组件 export 名改了但 scenes/index.ts 还在引用旧名
**解决**：
```tsx
// ✅ scenes/index.ts 必须与每个 Sxx.tsx 的 export 名一致
import { S00 } from './S00';  // 不是 S00_Cover
```

### 🟡 陷阱 5: 全量渲染前忘了清理 `out/`

旧 mp4 文件可能导致 render 进程冲突。建议每次全量前：
```bash
rm -rf out/*
```

### 🟡 陷阱 6: delay 时间用全局秒还是段内帧？

**统一用段内帧**：
```tsx
// ✅ 配音时间 90.5s 提到"左列"，段起 85.6s → 段内 (90.5-85.6)*30 = 147 帧
<SlideIn delay={147} from="left">...</SlideIn>
```

---

## 验证清单（每个段交付前必查）

- [ ] 13 段全部有画面（无黑屏、无元素缺失）
- [ ] 字幕条可见，显示**当前正在说的话**（不是摘要）
- [ ] 元素按话术顺序弹出（动效跟着配音锚点）
- [ ] 元素无重叠（严格分区：顶部 36-92 / 主体 130-870 / 字幕 / 底部）
- [ ] 配音时长 ≈ 视频时长（误差 < 1s）
- [ ] 音频双轨（h264 video + aac audio）

---

## 命令速查

```bash
# 抽帧验证（每段中点）
for sid_idx in "s00:1.5" "s01:10" ...; do
  sid=${sid_idx%:*}; t=${sid_idx#*:}
  ffmpeg -y -ss $t -i out/final.mp4 -frames:v 1 -q:v 2 /tmp/check_${sid}.jpg
done

# 验证音频双轨
ffprobe -v error -show_entries stream=codec_type,codec_name -of json out/final.mp4

# 像素 diff 看动画进度
ffmpeg -y -i out/final.mp4 -vf fps=1 /tmp/frames/frame_%03d.jpg
python -c "from PIL import Image, ImageChops; a,b=Image.open(...),Image.open(...); print(sum(map(abs, ImageChops.difference(a,b).getdata())))"
```

---

## 复用方式

**新项目启动清单**：
1. 复制 `src/_layout.tsx`、`src/_root_helper.tsx`、`src/Root.tsx`
2. 复制 `public/audio/sXX.mp3` 命名规范
3. 改 `src/scene_config.json` + `src/subtitles.json` + `src/text.json`
4. 重写 `src/scenes/S00.tsx ~ S12.tsx`（每段独立组件，**不要复制粘贴**）
5. 跑单 Scene 测试 → 全部 OK → 全量渲染
6. 抽帧验证视觉 + 字幕同步