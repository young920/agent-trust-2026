import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, DrawLine } from './_layout';

export const S02: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[2];
  const bars = cfg.bars;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      {/* 标题 */}
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · Prompt vs Harness
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0,
          fontSize: 100, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
          color: '#1a1a1a',
        }}>
          Prompt 是话筒，<br/>
          Harness <span style={{ color: '#C53F3F' }}>是会议</span>。
        </h1>
      </FadeUp>

      {/* 5 层条形图 — 主体区靠下 */}
      <div style={{
        position: 'absolute', top: 310, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        {bars.map((b, i) => {
          const delay = 14 + i * 4;
          const widthFrame = Math.max(0, frame - delay);
          const widthFactor = interpolate(widthFrame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
          const actualW = b.w * widthFactor;
          return (
            <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: widthFactor }}>
              <div style={{
                width: 140, fontSize: 22, fontWeight: 800,
                textAlign: 'right', color: '#1a1a1a', flexShrink: 0,
              }}>{b.label}</div>
              <div style={{
                height: 50, width: actualW,
                backgroundColor: b.color,
                display: 'flex', alignItems: 'center', paddingLeft: 18,
                fontSize: 17, fontWeight: 600, color: '#F5F0E8',
                whiteSpace: 'nowrap',
              }}>{b.desc}</div>
            </div>
          );
        })}
      </div>

      {/* 底部装饰 */}
      <FadeUp delay={50}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: 'rgba(197,63,63,0.06)',
          borderLeft: '4px solid #C53F3F',
          fontSize: 22, fontWeight: 600, color: '#1a1a1a',
        }}>
          {cfg.footer}
        </div>
      </FadeUp>
    </Stage>
  );
};