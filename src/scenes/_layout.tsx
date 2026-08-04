import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill } from 'remotion';
import subtitles from '../subtitles.json';

const PAPER = '#F5F0E8';
const INK = '#1a1a1a';
const BLOOD = '#C53F3F';
const PEACH = '#E8A598';
const MUTED = '#6b6b6b';
const RULE = '#d9d2c4';

export const editorialStyles = {
  fontFamily: '"Helvetica Neue", "Inter", "PingFang SC", "Source Han Sans CN", sans-serif',
  paper: PAPER,
  ink: INK,
  blood: BLOOD,
  peach: PEACH,
  muted: MUTED,
  rule: RULE,
};

export const TOP_NAMES = [
  '封面 · 可信完成',
  '问题 · 谁负责',
  '解法 · Harness',
  '引擎 · 两端汇合',
  '吞并 · 数字工作',
  '总线 · CLI',
  '风险 · 调用层级',
  '环境 · 能力边界',
  '语言 · 责任分布',
  'Skill · 通用知识',
  '未来 · 标准之战',
  '工程师 · 为结果负责',
  '总结 · 闭环可托付',
];

// 段落标题栏 — 顶部独立占位
export const TopBar: React.FC<{ segIndex: number; eyebrow: string }> = ({ segIndex, eyebrow }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 10], [-20, 0], { extrapolateRight: 'clamp' });
  const idxStr = String(segIndex).padStart(2, '0');
  const pageStr = String(segIndex + 1).padStart(3, '0');
  return (
    <div style={{
      position: 'absolute', top: 36, left: 100, right: 100, height: 56,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontSize: 16, fontWeight: 600, letterSpacing: '0.02em',
      borderBottom: `1px solid ${editorialStyles.rule}`,
      opacity: op, transform: `translateY(${y}px)`,
    }}>
      <span>
        <span style={{ color: editorialStyles.blood, fontWeight: 800, marginRight: 14, fontSize: 20 }}>{idxStr}</span>
        <span style={{ marginRight: 24 }}>{TOP_NAMES[segIndex]}</span>
        <span style={{ color: editorialStyles.blood, fontWeight: 700, letterSpacing: '0.18em', fontSize: 12, textTransform: 'uppercase' }}>{eyebrow}</span>
      </span>
      <span style={{ color: editorialStyles.muted, fontFamily: 'monospace' }}>A {pageStr} / 013</span>
    </div>
  );
};

// 底部页脚
export const BotBar: React.FC<{ segIndex: number }> = ({ segIndex }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const pageStr = String(segIndex + 1).padStart(3, '0');
  return (
    <div style={{
      position: 'absolute', bottom: 32, left: 100, right: 100, height: 30,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontSize: 12, fontWeight: 500, color: editorialStyles.muted,
    }}>
      <span>{TOP_NAMES[segIndex]}</span>
      <span style={{ fontFamily: 'monospace' }}>{pageStr} / 013</span>
    </div>
  );
};

// 纯字幕条 — 位于底部独立占位
// 显示当前正在播放的那句话，整句高亮
export const SubtitleBar: React.FC<{ segId: string; startTime: number }> = ({ segId, startTime }) => {
  const frame = useCurrentFrame();
  const currentTime = startTime + frame / 30;
  const segSubs = subtitles[segId] || [];
  // 当前句 = currentTime 在 [start, end] 区间
  const idx = segSubs.findIndex(s => currentTime >= s.start && currentTime < s.end);
  if (idx < 0) {
    // 末句后
    if (segSubs.length > 0 && currentTime >= segSubs[segSubs.length - 1].end) {
      return <SubtitleLine text={segSubs[segSubs.length - 1].text} active={false} />;
    }
    return null;
  }
  return <SubtitleLine text={segSubs[idx].text} active={true} />;
};

const SubtitleLine: React.FC<{ text: string; active: boolean }> = ({ text, active }) => {
  return (
    <div style={{
      position: 'absolute',
      bottom: 75, left: 100, right: 100,
      minHeight: 56, maxHeight: 110,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '14px 28px',
      backgroundColor: active ? 'rgba(26,26,26,0.95)' : 'rgba(26,26,26,0.55)',
      color: '#F5F0E8',
      fontSize: 30, fontWeight: active ? 800 : 500, lineHeight: 1.35,
      letterSpacing: '0.005em',
      textAlign: 'center',
      transition: 'background-color 0.3s, font-weight 0.3s',
      boxShadow: active ? '0 4px 18px rgba(0,0,0,0.18)' : 'none',
    }}>
      <span style={{
        color: active ? '#F5F0E8' : 'rgba(245,240,232,0.55)',
        fontWeight: active ? 800 : 400,
      }}>{text}</span>
    </div>
  );
};

// 通用 Scene wrapper — 严格分区
// 顶部 0~120 (TopBar) | 主体 130~870 | 字幕 870~990 (SubtitleBar) | 底部 990~1080 (BotBar)
export const Stage: React.FC<{
  segIndex: number;
  segId: string;
  startTime: number;
  eyebrow: string;
  children: React.ReactNode;
}> = ({ segIndex, segId, startTime, eyebrow, children }) => {
  return (
    <AbsoluteFill style={{
      backgroundColor: editorialStyles.paper,
      fontFamily: editorialStyles.fontFamily,
      color: editorialStyles.ink,
    }}>
      <TopBar segIndex={segIndex} eyebrow={eyebrow} />
      {/* 主体区 130~870 (740px 高) */}
      <div style={{ position: 'absolute', top: 120, left: 100, right: 100, bottom: 220 }}>
        {children}
      </div>
      <SubtitleBar segId={segId} startTime={startTime} />
      <BotBar segIndex={segIndex} />
    </AbsoluteFill>
  );
};

// 辅助：FadeUp
export const FadeUp: React.FC<{ delay: number; duration?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay, duration = 18, children, style }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [delay, delay + duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(frame, [delay, delay + duration], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ opacity: op, transform: `translateY(${y}px)`, ...style }}>{children}</div>;
};

// 辅助：PopIn（spring）
export const PopIn: React.FC<{ delay: number; children: React.ReactNode; style?: React.CSSProperties; damping?: number }> = ({ delay, children, style, damping = 14 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping, stiffness: 180, mass: 0.6 } });
  return <div style={{ transform: `scale(${Math.max(0, s)})`, opacity: Math.max(0, s), ...style }}>{children}</div>;
};

// 辅助：PopInX（水平滑入）
export const SlideIn: React.FC<{ delay: number; from?: 'left' | 'right' | 'top' | 'bottom'; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay, from = 'left', children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 130, mass: 0.7 } });
  const dirs = {
    left: [-60, 0], right: [60, 0], top: [0, -60], bottom: [0, 60],
  };
  const [dx, dy] = dirs[from];
  return <div style={{ transform: `translate(${interpolate(s, [0,1], [dx, 0])}px, ${interpolate(s, [0,1], [dy, 0])}px)`, opacity: Math.max(0, s), ...style }}>{children}</div>;
};

// 辅助：DrawLine — width 从 0 增长
export const DrawLine: React.FC<{ delay: number; duration?: number; width: number; height?: number; color?: string; style?: React.CSSProperties }> = ({ delay, duration = 24, width, height = 4, color = '#C53F3F', style }) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [delay, delay + duration], [0, width], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ width: w, height, backgroundColor: color, ...style }} />;
};

// 辅助：ScaleX — 元素从左向右"画"出来
export const ScaleX: React.FC<{ delay: number; duration?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ delay, duration = 20, children, style }) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [delay, delay + duration], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ clipPath: `inset(0 ${100 - w}% 0 0)`, ...style }}>{children}</div>;
};

// 辅助：数字滚动 0 → N
export const CountUp: React.FC<{ to: number; delay: number; duration?: number; format?: (n: number) => string; style?: React.CSSProperties }> = ({ to, delay, duration = 30, format, style }) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const val = Math.min(to, Math.floor(interpolate(f, [0, duration], [0, to], { extrapolateRight: 'clamp' })));
  return <span style={style}>{format ? format(val) : val}</span>;
};