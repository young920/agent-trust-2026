import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, SlideIn, DrawLine } from './_layout';

export const S06: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[6];
  // s06 段起 146.3s, 5 个层级从 149.4~173.8 (段内 3.1~27.5s = 93~825 帧)
  // 每层 ~150 帧
  const tiers = [
    { lvl: '01', name: '结构化 API',    sub: '有 schema，错了马上报错',   risk: '低', delay: 100 },
    { lvl: '02', name: 'MCP',           sub: '机器合约',                  risk: '中', delay: 250 },
    { lvl: '03', name: 'WebMCP',        sub: '浏览器内 MCP',              risk: '中', delay: 400 },
    { lvl: '04', name: '无障碍 DOM',    sub: '通过语义层拿数据',          risk: '中高', delay: 550 },
    { lvl: '05', name: '截图 + 视觉',   sub: '模型只能猜',                risk: '高', delay: 700 },
    { lvl: '06', name: 'OS computer use', sub: '直接操作系统',             risk: '最高', delay: 850 },
  ];
  const riskColor = (r: string) => r.includes('高') ? '#C53F3F' : r.includes('中') ? '#E8A598' : '#6b6b6b';

  return (
    <Stage segIndex={segIndex} segId={segId || 's06'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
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
          风险在哪？<br />
          <span style={{ fontSize: 36, color: '#6b6b6b' }}>按调用层级往下排。</span>
        </h1>
      </FadeUp>

      <DrawLine delay={20} duration={22} width={1100} height={3} style={{ marginTop: 22, marginBottom: 24 }} />

      {/* 6 个层级 — 垂直堆叠，每个按话术顺序弹入 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {tiers.map((t, i) => (
          <PopIn key={t.lvl} delay={t.delay} damping={12}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 18,
              padding: '12px 18px',
              backgroundColor: 'rgba(245,240,232,0.6)',
              borderLeft: `4px solid ${riskColor(t.risk)}`,
            }}>
              <div style={{
                fontSize: 22, fontWeight: 900, color: riskColor(t.risk),
                minWidth: 36, letterSpacing: '-0.02em',
              }}>{t.lvl}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>{t.name}</div>
                <div style={{ fontSize: 13, color: '#6b6b6b', marginTop: 2 }}>{t.sub}</div>
              </div>
              <div style={{
                padding: '4px 10px',
                backgroundColor: riskColor(t.risk),
                color: '#F5F0E8',
                fontSize: 12, fontWeight: 800,
                letterSpacing: '0.08em', textTransform: 'uppercase',
              }}>{t.risk}</div>
            </div>
          </PopIn>
        ))}
      </div>

      <FadeUp delay={980}>
        <div style={{
          marginTop: 16,
          padding: '12px 22px',
          borderLeft: `5px solid #C53F3F`,
          backgroundColor: 'rgba(197,63,63,0.08)',
        }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>
            越往下，越要靠猜，出错代价越大。
          </div>
        </div>
      </FadeUp>
    </Stage>
  );
};