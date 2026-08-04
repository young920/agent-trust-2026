import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, DrawLine } from './_layout';

export const S01: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[1];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 主标题 split in
  const titleOp = interpolate(frame, [4, 22], [0, 1], { extrapolateRight: 'clamp' });
  const titleX = interpolate(frame, [4, 22], [-60, 0], { extrapolateRight: 'clamp' });

  // 红色字 spring pop
  const redPop = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 180, mass: 0.6 } });

  // 箭头 grow
  const arrowW = interpolate(frame, [20, 40], [0, 200], { extrapolateRight: 'clamp' });

  // 右侧 callout 卡片 pop in
  const cardPop = spring({ frame: frame - 16, fps, config: { damping: 16, stiffness: 140, mass: 0.8 } });

  return (
    <Stage segIndex={segIndex} segId={segId || 's00'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      {/* 左半区 — 标题 (130~870 内靠左) */}
      <div style={{
        position: 'absolute', top: 30, left: 0, width: 1100,
      }}>
        <FadeUp delay={2}>
          <div style={{
            fontSize: 22, fontWeight: 700, letterSpacing: '0.16em',
            color: '#C53F3F', textTransform: 'uppercase', marginBottom: 24,
          }}>
            {cfg.leftTitle}
          </div>
        </FadeUp>

        <h1 style={{
          fontSize: 130, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.04em', margin: 0,
          opacity: titleOp, transform: `translateX(${titleX}px)`,
        }}>
          模型能<span style={{
            color: '#C53F3F',
            display: 'inline-block',
            transform: `scale(${Math.max(0.5, redPop)})`,
            transformOrigin: 'left center',
          }}>回答</span>，<br/>
          但<span style={{
            color: '#C53F3F',
            display: 'inline-block',
            transform: `scale(${Math.max(0.5, spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 180, mass: 0.6 } }))})`,
            transformOrigin: 'left center',
          }}>没法负责</span>。
        </h1>

        {/* 解释 */}
        <FadeUp delay={28}>
          <div style={{
            marginTop: 50,
            fontSize: 30, fontWeight: 500, lineHeight: 1.5,
            color: '#6b6b6b', maxWidth: 900,
          }}>
            意图 → 结果之间那段空白，没人填。<br/>
            2025 规则变了 — 先问结果负不负责，再问回答对不对。
          </div>
        </FadeUp>

        {/* 装饰箭头 + 文案 */}
        <FadeUp delay={36}>
          <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: arrowW, height: 3, backgroundColor: '#C53F3F' }} />
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1a1a1a', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
              THE PARADIGM SHIFT
            </div>
          </div>
        </FadeUp>
      </div>

      {/* 右半区 — KEY SHIFT 卡片 (130~870 内靠右) */}
      <div style={{
        position: 'absolute', top: 130, right: 0, width: 460,
        transform: `scale(${Math.max(0, cardPop)})`,
        transformOrigin: 'top right',
      }}>
        <div style={{
          padding: '40px 36px',
          backgroundColor: '#1a1a1a',
          color: '#F5F0E8',
          borderTop: '6px solid #C53F3F',
        }}>
          <div style={{
            fontSize: 14, fontWeight: 700, letterSpacing: '0.2em',
            color: '#E8A598', marginBottom: 20,
          }}>
            KEY SHIFT
          </div>
          <div style={{
            fontSize: 44, fontWeight: 900, lineHeight: 1.15,
            letterSpacing: '-0.03em', marginBottom: 24,
          }}>
            可信<br/>
            <span style={{ color: '#E8A598' }}>比能力更重要</span>
          </div>
          <div style={{
            fontSize: 18, fontWeight: 500, lineHeight: 1.5,
            color: 'rgba(245,240,232,0.7)',
          }}>
            2024 看能力，2025 看可信。
          </div>
        </div>
      </div>
    </Stage>
  );
};