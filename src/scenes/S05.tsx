import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn } from './_layout';

export const S05: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[5];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 中央节点 pop
  const centerPop = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 120, mass: 1.2 } });

  // 4 表面 stagger
  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · 中央辐射
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0, right: 0,
          fontSize: 110, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          CLI 才是<span style={{ color: '#C53F3F' }}>真正的</span><br/>
          <span style={{ color: '#C53F3F' }}>调度中心</span>。
        </h1>
      </FadeUp>

      {/* 中央 CLI 红盒 */}
      <div style={{
        position: 'absolute', top: 320, left: '50%', transform: `translateX(-50%) scale(${Math.max(0, centerPop)})`,
      }}>
        <div style={{
          width: 260, height: 120,
          backgroundColor: '#C53F3F', color: '#F5F0E8',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 16px 48px rgba(197,63,63,0.35)',
        }}>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: '0.02em' }}>{cfg.centerLabel}</div>
          <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, marginTop: 6, letterSpacing: '0.2em' }}>{cfg.centerSub}</div>
        </div>
      </div>

      {/* 4 表面 — 在 CLI 下方一行 */}
      <div style={{
        position: 'absolute', top: 510, left: 0, right: 0,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16,
      }}>
        {cfg.surfaces.map((name, i) => (
          <FadeUp key={name} delay={22 + i * 4} duration={20}>
            <div style={{
              padding: '20px 18px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #d9d2c4',
              borderLeft: '4px solid #C53F3F',
              textAlign: 'left',
            }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#1a1a1a', letterSpacing: '-0.02em' }}>
                {name}
              </div>
              <div style={{ fontSize: 15, color: '#6b6b6b', marginTop: 4 }}>
                {cfg.surfaceDescs[i]}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={48}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: '#1a1a1a', color: '#F5F0E8',
          fontSize: 22, fontWeight: 600,
        }}>
          Agent 不绑表面 — 聊天框启动，IDE 看到，浏览器接手
        </div>
      </FadeUp>
    </Stage>
  );
};