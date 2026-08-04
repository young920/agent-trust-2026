import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp } from './_layout';

export const S09: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[9];
  const parts = cfg.parts;
  const frame = useCurrentFrame();

  // 中心圆 draw
  const circleR = interpolate(frame, [10, 50], [0, 110], { extrapolateRight: 'clamp' });

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · 5 件闭合
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0, right: 0,
          fontSize: 100, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          Skill 不是 prompt，<br/>
          是<span style={{ color: '#C53F3F' }}>五件事</span>。
        </h1>
      </FadeUp>

      {/* 5 个编号卡 — 主体区 280~740 */}
      <div style={{
        position: 'absolute', top: 280, left: 0, right: 0,
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16,
      }}>
        {parts.map((p, i) => (
          <FadeUp key={p.num} delay={16 + i * 3} duration={20}>
            <div style={{
              padding: '28px 20px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #d9d2c4',
              textAlign: 'center',
              position: 'relative',
              minHeight: 220,
            }}>
              <div style={{
                position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                width: 50, height: 50, borderRadius: '50%',
                backgroundColor: '#C53F3F', color: '#F5F0E8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 900,
              }}>{p.num}</div>
              <div style={{ marginTop: 30, fontSize: 56, fontWeight: 300, color: '#6b6b6b', marginBottom: 14, lineHeight: 1 }}>
                {p.icon}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#1a1a1a', lineHeight: 1.3 }}>
                {p.name}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={44}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: '#1a1a1a', color: '#F5F0E8',
          fontSize: 22, fontWeight: 600,
        }}>
          五件闭合 → Skill 才可托付
        </div>
      </FadeUp>
    </Stage>
  );
};