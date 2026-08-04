# Agent Trust 2026 · 信息图视频生成器

> 13 段独立 Scene · 配音同步字幕 · 锚点动效 · Editorial 设计 · 一键渲染

用 **Remotion** 重建 2026 Agent 行业全景图（21 分钟信息图演讲视频），沉淀了一套**信息图视频生成 SOP**：从配音到字幕、从锚点动效到分区分层。

## 最终成品

- 视频：`out/final.mp4`（22-25 MB · 384.6s · 1920×1080 · h264 + aac）
- 13 段独立 Scene
- 13 段 Edge TTS 配音自动嵌入
- 字幕按句实时切换，跟配音同步
- 锚点动效：六笔收购顺序弹出、环境三档对比、标准战场左右对照

## 设计原则

- **Editorial 设计风格**：米白 `#F5F0E8` + 深灰 `#1a1a1a` + 红色 `#C53F3F`
- **严格分区**：顶部 36-92 / 主体 130-870 / 字幕 / 底部（**元素永不重叠**）
- **配音驱动动效**：每个元素的入场时间 = 配音锚点时间
- **字幕独立渲染**：从 `subtitles.json` 读取，**自动跟配音同步**

## 技术栈

- Remotion 4.x（React 18 + TypeScript）
- 13 个独立 Scene 组件
- 1 个共享 `_layout.tsx`（Stage / FadeUp / PopIn / SlideIn / DrawLine / ScaleX / CountUp / SubtitleBar）
- ffmpeg（生成时间线、字幕切分、抽帧验证）

## 快速开始

```bash
# 1. 安装
npm install

# 2. 渲染
npx remotion render src/index.tsx AgentTrust out/final.mp4 --concurrency=8

# 3. 验证（每段中点抽帧）
./scripts/verify.sh
```

## 项目结构

```
src/
├── index.tsx              # 入口
├── Root.tsx               # Composition 定义
├── _root_helper.tsx       # 13 Sequence + Audio 嵌入
├── _layout.tsx            # 共享 Stage + 动效工具集
├── scenes/
│   ├── index.ts           # 13 Scene 组件数组
│   └── S00.tsx ~ S12.tsx  # 每段独立组件
├── scene_config.json      # 每段的内容配置
├── subtitles.json         # 字幕按句时间戳
├── timeline.json          # 13 段时间线
└── text.json              # 13 段文本
public/audio/              # 13 段配音 .mp3（s00.mp3 ~ s12.mp3）
out/                       # 渲染输出
SOP.md                     # 完整 SOP（含 6 个致命陷阱 + 复用清单）
```

## 完整 SOP

见 [SOP.md](./SOP.md)：
- 数据生成流程（配音 → 时间线 → 字幕切分 → 内容配置）
- Stage 严格分区架构
- SubtitleBar 纯字幕同步原理
- 锚点动效设计模式（顺序弹出、左右对照、三档对比）
- Editorial 设计规范（颜色 / 字体 / 禁用项）
- **6 个致命陷阱**（React #130 / ReferenceError / JSON 路径 / 解构 / 旧签名残留 / 缓存）
- 验证清单 + 命令速查

## 复用方式

**做新信息图视频**（13 段、384s 量级）：
1. 复制 `_layout.tsx` `_root_helper.tsx` `Root.tsx`
2. 准备 13 段配音 `.mp3`（命名 s00.mp3 ~ s12.mp3）
3. 生成 `timeline.json` `text.json` `subtitles.json` `scene_config.json`
4. 写 13 个 Scene 组件（**不要复制粘贴**——每段独立设计）
5. 跑单 Scene 测试 → 全量渲染

## License

MIT