import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp } from './_layout';

export const S08: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[8];
  const langs = cfg.langs;
  const frame = useCurrentFrame();

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · 4 层
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0, right: 0,
          fontSize: 96, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          上层错可回滚，<br/>
          底层错就是<span style={{ color: '#C53F3F' }}>事故</span>。
        </h1>
      </FadeUp>

      {/* 4 行语言卡 */}
      <div style={{
        position: 'absolute', top: 290, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        {langs.map((l, i) => {
          const delay = 14 + i * 4;
          const wFrame = Math.max(0, frame - delay);
          const w = interpolate(wFrame, [0, 18], [0, l.barW], { extrapolateRight: 'clamp' });
          return (
            <FadeUp key={l.name} delay={delay} duration={20}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '220px 200px 1fr 140px',
                alignItems: 'center', gap: 24,
                padding: '16px 22px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #d9d2c4',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 6, height: 36, backgroundColor: l.color }} />
                  <div style={{ fontSize: 24, fontWeight: 900, color: '#1a1a1a' }}>{l.name}</div>
                </div>
                <div style={{ fontSize: 17, fontWeight: 600, color: '#6b6b6b' }}>{l.layer}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ flex: 1, height: 8, backgroundColor: '#d9d2c4' }}>
                    <div style={{ height: 8, width: `${w}%`, backgroundColor: l.color }} />
                  </div>
                  <div style={{
                    fontSize: 12, fontWeight: 700, color: l.color,
                    padding: '4px 10px', border: `1px solid ${l.color}`,
                    letterSpacing: '0.06em',
                  }}>{l.risk}</div>
                </div>
                <div style={{ fontSize: 14, color: '#6b6b6b', textAlign: 'right' }}>{l.risk}</div>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </Stage>
  );
};