import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, SlideIn, DrawLine } from './_layout';

export const S10: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[10];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // s10 段起 283.7s, "看左列" 在 286.5s (段内 2.8s = 84 帧)
  // "看右列" 在 298.2s (段内 14.5s = 435 帧)
  // 每列 5 项
  const leftItems = [
    { name: '可读表面',   sub: 'Agent-readable surfaces' },
    { name: '持久化身份', sub: 'Persistent identity' },
    { name: '人机接管',   sub: 'Human handoff' },
    { name: '注意力协作', sub: 'Attention collaboration' },
    { name: '上下文协议', sub: 'Context protocol' },
  ];
  const rightItems = [
    { name: '可编程语义',     sub: 'Programmable semantics' },
    { name: 'MCP / WebMCP',   sub: 'Wire protocols' },
    { name: '环境快照',       sub: 'Environment snapshots' },
    { name: '动作凭证',       sub: 'Action credentials' },
    { name: '审计追踪',       sub: 'Audit trail' },
  ];

  const leftStart = 90;    // "看左列" 段内 84 帧
  const rightStart = 440;  // "看右列" 段内 435 帧
  const itemGap = 22;      // 每项间隔
  const introFade = 60;

  return (
    <Stage segIndex={segIndex} segId={segId || 's10'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={4}>
        <div style={{
          fontSize: 22, fontWeight: 700, color: '#C53F3F',
          letterSpacing: '0.16em', textTransform: 'uppercase',
          marginBottom: 14,
        }}>{cfg.eyebrow}</div>
      </FadeUp>

      <FadeUp delay={8}>
        <h1 style={{
          fontSize: 70, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.035em', margin: 0,
          color: '#1a1a1a',
        }}>
          下一个战场在哪？<br />
          <span style={{ color: '#C53F3F' }}>标准化。</span>
        </h1>
      </FadeUp>

      <DrawLine delay={20} duration={22} width={1100} height={3} style={{ marginTop: 22, marginBottom: 26 }} />

      {/* 左右两列 */}
      <div style={{ display: 'flex', gap: 36 }}>
        {/* 左列 */}
        <div style={{ flex: 1 }}>
          <FadeUp delay={introFade}>
            <div style={{
              fontSize: 16, fontWeight: 800, color: '#C53F3F',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: 12, paddingBottom: 8,
              borderBottom: '2px solid #C53F3F',
            }}>看左列 · 体验层</div>
          </FadeUp>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {leftItems.map((it, i) => (
              <SlideIn key={i} delay={leftStart + i * itemGap} from="left">
                <div style={{
                  padding: '12px 16px',
                  backgroundColor: 'rgba(245,240,232,0.6)',
                  borderLeft: `3px solid #C53F3F`,
                }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>{it.name}</div>
                  <div style={{ fontSize: 11, color: '#6b6b6b', marginTop: 2, letterSpacing: '0.04em' }}>{it.sub}</div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>

        {/* 中线分隔 */}
        <div style={{ width: 2, backgroundColor: '#d9d2c4' }} />

        {/* 右列 */}
        <div style={{ flex: 1 }}>
          <FadeUp delay={introFade + 30}>
            <div style={{
              fontSize: 16, fontWeight: 800, color: '#1a1a1a',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              marginBottom: 12, paddingBottom: 8,
              borderBottom: '2px solid #1a1a1a',
            }}>看右列 · 标准层</div>
          </FadeUp>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rightItems.map((it, i) => (
              <SlideIn key={i} delay={rightStart + i * itemGap} from="right">
                <div style={{
                  padding: '12px 16px',
                  backgroundColor: 'rgba(245,240,232,0.6)',
                  borderRight: `3px solid #1a1a1a`,
                  borderLeft: 'none',
                }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>{it.name}</div>
                  <div style={{ fontSize: 11, color: '#6b6b6b', marginTop: 2, letterSpacing: '0.04em' }}>{it.sub}</div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </div>

      <FadeUp delay={920}>
        <div style={{
          marginTop: 24,
          padding: '14px 22px',
          borderLeft: `5px solid #C53F3F`,
          backgroundColor: 'rgba(197,63,63,0.08)',
        }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>
            每件都缺一个共同标准。<br />
            <span style={{ color: '#C53F3F' }}>未来十年是标准之战</span>——谁定义协议，谁就定义生态。
          </div>
        </div>
      </FadeUp>
    </Stage>
  );
};