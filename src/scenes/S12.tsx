import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp } from './_layout';

export const S12: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[12];
  const failures = cfg.failures;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 收尾大字 pop
  const endPop = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 140, mass: 0.8 } });

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · 12 类失败
        </div>
      </FadeUp>

      <h1 style={{
        position: 'absolute', top: 35, left: 0, right: 0,
        fontSize: 120, fontWeight: 900, lineHeight: 1.0,
        letterSpacing: '-0.045em', margin: 0,
        transform: `scale(${Math.max(0.7, endPop)})`,
        transformOrigin: 'left top',
      }}>
        能<span style={{ color: '#C53F3F' }}>闭环</span>，<br/>
        <span style={{ color: '#C53F3F' }}>才可托付</span>。
      </h1>

      {/* 12 失败模式网格 — 主体区 */}
      <div style={{
        position: 'absolute', top: 320, left: 0, right: 0,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8,
      }}>
        {failures.map((f, i) => (
          <FadeUp key={f} delay={18 + i * 2} duration={16}>
            <div style={{
              padding: '12px 14px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #d9d2c4',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                fontSize: 11, fontWeight: 900, color: '#C53F3F',
                fontFamily: 'monospace', letterSpacing: '0.05em',
              }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: '#1a1a1a' }}>{f}</div>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={48}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: '#C53F3F', color: '#F5F0E8',
          fontSize: 22, fontWeight: 700,
        }}>
          这才是零信任的真正起点
        </div>
      </FadeUp>
    </Stage>
  );
};