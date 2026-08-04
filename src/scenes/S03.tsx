import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, DrawLine } from './_layout';

export const S03: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[3];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 中心连线扫过
  const lineH = interpolate(frame, [20, 60], [0, 280], { extrapolateRight: 'clamp' });

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={2}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
          color: '#C53F3F', textTransform: 'uppercase',
        }}>
          {cfg.eyebrow} · Vercel × Cloudflare
        </div>
      </FadeUp>

      <FadeUp delay={6}>
        <h1 style={{
          position: 'absolute', top: 35, left: 0, right: 0,
          fontSize: 100, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
        }}>
          两台引擎，<span style={{ color: '#C53F3F' }}>在汇合</span>。
        </h1>
      </FadeUp>

      {/* 左右两个大卡片 */}
      <div style={{
        position: 'absolute', top: 290, left: 0, right: 0,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36,
      }}>
        <FadeUp delay={14} duration={24}>
          <div style={{
            padding: '36px 32px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #d9d2c4',
            borderTop: '6px solid #1a1a1a',
          }}>
            <div style={{
              fontSize: 14, fontWeight: 700, letterSpacing: '0.2em',
              color: '#6b6b6b', marginBottom: 18,
            }}>{cfg.leftCard.from}</div>
            <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 20, color: '#1a1a1a' }}>
              {cfg.leftCard.name}
            </div>
            <div style={{ fontSize: 22, lineHeight: 1.6, color: '#1a1a1a' }}>
              {cfg.leftCard.items}
            </div>
            <div style={{
              marginTop: 24, fontSize: 18, fontWeight: 600,
              color: '#6b6b6b', paddingTop: 16,
              borderTop: '1px solid #d9d2c4',
            }}>↓ 往下长出手脚</div>
          </div>
        </FadeUp>

        <FadeUp delay={20} duration={24}>
          <div style={{
            padding: '36px 32px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #d9d2c4',
            borderTop: '6px solid #C53F3F',
          }}>
            <div style={{
              fontSize: 14, fontWeight: 700, letterSpacing: '0.2em',
              color: '#C53F3F', marginBottom: 18,
            }}>{cfg.rightCard.from}</div>
            <div style={{ fontSize: 56, fontWeight: 900, marginBottom: 20, color: '#1a1a1a' }}>
              {cfg.rightCard.name}
            </div>
            <div style={{ fontSize: 22, lineHeight: 1.6, color: '#1a1a1a' }}>
              {cfg.rightCard.items}
            </div>
            <div style={{
              marginTop: 24, fontSize: 18, fontWeight: 600,
              color: '#C53F3F', paddingTop: 16,
              borderTop: '1px solid #d9d2c4',
            }}>↑ 往上长出脑子</div>
          </div>
        </FadeUp>
      </div>

      {/* 中间垂直线 */}
      <div style={{
        position: 'absolute', top: 380, left: '50%',
        transform: 'translateX(-50%)',
        width: 3, height: lineH,
        backgroundColor: '#C53F3F',
        opacity: 0.6,
      }} />

      <FadeUp delay={44}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '14px 20px',
          backgroundColor: '#1a1a1a', color: '#F5F0E8',
          fontSize: 24, fontWeight: 700,
        }}>
          算力迁移 → 90% 延迟压到 <span style={{ color: '#E8A598' }}>300ms</span> 以内
        </div>
      </FadeUp>
    </Stage>
  );
};