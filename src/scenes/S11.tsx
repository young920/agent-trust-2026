import React from 'react';
import config from '../scene_config.json';
import { Stage, FadeUp } from './_layout';

export const S11: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[11];
  const principles = cfg.principles;

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · 3 件事
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0, right: 0,
          fontSize: 102, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          从写代码的人，<br/>
          变成为<span style={{ color: '#C53F3F' }}>结果</span>负责的人。
        </h1>
      </FadeUp>

      <div style={{
        position: 'absolute', top: 290, left: 0, right: 0,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20,
      }}>
        {principles.map((p, i) => (
          <FadeUp key={p.num} delay={14 + i * 4} duration={22}>
            <div style={{
              padding: '36px 28px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #d9d2c4',
              borderTop: '6px solid #C53F3F',
              minHeight: 340,
            }}>
              <div style={{
                fontSize: 72, fontWeight: 900, color: '#C53F3F',
                lineHeight: 1, marginBottom: 24, letterSpacing: '-0.04em',
                fontVariantNumeric: 'tabular-nums',
              }}>{p.num}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 16, lineHeight: 1.3, letterSpacing: '-0.02em' }}>
                {p.name}
              </div>
              <div style={{ fontSize: 18, color: '#6b6b6b', lineHeight: 1.5 }}>
                {p.desc}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={50}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: '#1a1a1a', color: '#F5F0E8',
          fontSize: 24, fontWeight: 700,
        }}>
          能识错 · 能回收 · 能解释 · 能修复
        </div>
      </FadeUp>
    </Stage>
  );
};