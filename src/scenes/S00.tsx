import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, SlideIn, DrawLine, ScaleX, CountUp } from './_layout';

export const S00: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[0];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. eyebrow 顶部淡入
  // 2. 横线扫过
  const lineW = interpolate(frame, [10, 38], [0, 1100], { extrapolateRight: 'clamp' });

  // 3. 主标题字级别 stagger 飞入
  const headlineChars = cfg.headline.split('');
  const charSp = headlineChars.map((_, i) =>
    spring({ frame: frame - 12 - i * 2, fps, config: { damping: 16, stiffness: 180, mass: 0.5 } })
  );

  // 4. 副标题（红色）滑入
  const subOp = interpolate(frame, [22, 38], [0, 1], { extrapolateRight: 'clamp' });
  const subY = interpolate(frame, [22, 38], [30, 0], { extrapolateRight: 'clamp' });

  // 5. 右侧大数字 0 → 2026 滚动 + 渐显
  const yearOp = interpolate(frame, [30, 42], [0, 1], { extrapolateRight: 'clamp' });
  const yearScale = spring({ frame: frame - 36, fps, config: { damping: 12, stiffness: 100, mass: 1.0 } });

  // 6. 左侧标签底部滑入
  const tagOp = interpolate(frame, [44, 60], [0, 1], { extrapolateRight: 'clamp' });

  // 7. 右上角右上小标 pop
  const cornerSp = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 200, mass: 0.5 } });

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      {/* 右上小标 — "AGENT TRUST / 2026" */}
      <PopIn delay={8}>
        <div style={{
          position: 'absolute', top: -10, right: -40,
          transform: `scale(${Math.max(0, cornerSp)})`,
          padding: '8px 16px',
          backgroundColor: '#C53F3F',
          color: '#F5F0E8',
          fontSize: 14, fontWeight: 800,
          letterSpacing: '0.2em',
        }}>FROM 2024 → 2026</div>
      </PopIn>

      {/* eyebrow */}
      <FadeUp delay={6}>
        <div style={{
          position: 'absolute', top: 10, left: 0,
          fontSize: 18, fontWeight: 700, letterSpacing: '0.18em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          ⏤ {cfg.eyebrow}
        </div>
      </FadeUp>

      {/* 装饰横线 */}
      <div style={{ position: 'absolute', top: 60, left: 0 }}>
        <div style={{ width: lineW, height: 3, backgroundColor: '#C53F3F' }} />
      </div>

      {/* 主标题字级别 */}
      <div style={{ position: 'absolute', top: 100, left: 0 }}>
        <h1 style={{
          fontSize: 156, fontWeight: 900, lineHeight: 1.0,
          letterSpacing: '-0.045em', margin: 0,
          color: '#1a1a1a',
        }}>
          {headlineChars.map((ch, i) => (
            <span key={i} style={{
              display: 'inline-block',
              transform: `translateY(${(1 - charSp[i]) * 40}px) rotate(${(1 - charSp[i]) * -8}deg)`,
              opacity: Math.max(0, charSp[i]),
            }}>{ch}</span>
          ))}
        </h1>
      </div>

      {/* 副标题（红色） */}
      <div style={{
        position: 'absolute', top: 270, left: 0,
        opacity: subOp, transform: `translateY(${subY}px)`,
      }}>
        <h2 style={{
          fontSize: 156, fontWeight: 900, lineHeight: 1.0,
          letterSpacing: '-0.045em', margin: 0,
          color: '#C53F3F',
        }} dangerouslySetInnerHTML={{ __html: cfg.subhead }} />
      </div>

      {/* 右侧大数字 2026 */}
      <div style={{
        position: 'absolute', bottom: -30, right: -50,
        opacity: yearOp,
        transform: `scale(${Math.max(0, yearScale)})`,
        transformOrigin: 'right bottom',
      }}>
        <div style={{
          fontSize: 240, fontWeight: 900, lineHeight: 0.85,
          letterSpacing: '-0.06em',
          color: '#E8A598',
          opacity: 0.55,
          fontVariantNumeric: 'tabular-nums',
        }}>2026</div>
      </div>

      {/* 左下 tagline */}
      <SlideIn delay={46} from="bottom">
        <div style={{
          position: 'absolute', bottom: -10, left: 0,
          padding: '16px 24px',
          borderLeft: `5px solid #C53F3F`,
          backgroundColor: 'rgba(197,63,63,0.08)',
          opacity: tagOp,
        }}>
          <div style={{
            fontSize: 26, fontWeight: 700, color: '#1a1a1a',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }} dangerouslySetInnerHTML={{ __html: cfg.tagline }} />
        </div>
      </SlideIn>

      {/* 右上小数字 "AGENTS" */}
      <FadeUp delay={52}>
        <div style={{
          position: 'absolute', bottom: 0, right: 0,
          fontSize: 14, fontWeight: 800, color: '#1a1a1a',
          letterSpacing: '0.3em',
        }}>
          A · G · E · N · T · S · —— · T · R · U · S · T
        </div>
      </FadeUp>
    </Stage>
  );
};