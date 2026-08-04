import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, SlideIn, DrawLine } from './_layout';

export const S04: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[4];
  // s04 段起 85.6s = 段内相对时间
  // 6 笔收购在配音 90.5~113.9 (段内 4.9s~28.3s = 147~849 帧)
  // 每笔间隔 ~125 帧
  const acquires = [
    { idx: '01', buyer: 'Anthropic', target: 'Bun',      eats: 'JS 运行时',     delay: 150 },
    { idx: '02', buyer: 'OpenAI',    target: 'Astral',   eats: 'Python 工具链',  delay: 280 },
    { idx: '03', buyer: 'Cloudflare', target: 'VoidZero', eats: '前端构建',     delay: 410 },
    { idx: '04', buyer: 'Atlassian', target: 'Dia',      eats: '浏览器',       delay: 540 },
    { idx: '05', buyer: 'OpenAI',    target: 'Windsurf', eats: 'IDE',          delay: 670 },
    { idx: '06', buyer: 'Google',    target: 'Wiz',      eats: '安全',         delay: 800 },
  ];
  return (
    <Stage segIndex={segIndex} segId={segId || 's04'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={4}>
        <div style={{
          fontSize: 22, fontWeight: 700, color: '#C53F3F',
          letterSpacing: '0.16em', textTransform: 'uppercase',
          marginBottom: 16,
        }}>{cfg.eyebrow}</div>
      </FadeUp>

      <FadeUp delay={8}>
        <h1 style={{
          fontSize: 78, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.035em', margin: 0,
          color: '#1a1a1a',
        }}>
          编程工具只是楔子——<br />
          <span style={{ color: '#C53F3F' }}>它们要吞掉所有数字工作</span>。
        </h1>
      </FadeUp>

      <DrawLine delay={20} duration={22} width={1100} height={3} style={{ marginTop: 24, marginBottom: 24 }} />

      {/* 六笔收购 — 2 列 × 3 行 */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'repeat(3, 1fr)',
        gap: 14, maxWidth: 1100,
      }}>
        {acquires.map((a, i) => (
          <PopIn key={a.idx} delay={a.delay} damping={12}>
            <div style={{
              padding: '12px 18px',
              borderLeft: `4px solid #C53F3F`,
              backgroundColor: 'rgba(245,240,232,0.7)',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{
                fontSize: 26, fontWeight: 900, color: '#C53F3F',
                minWidth: 38, letterSpacing: '-0.02em',
              }}>{a.idx}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#6b6b6b', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {a.buyer} <span style={{ color: '#C53F3F' }}>收</span> {a.target}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginTop: 2 }}>
                  吃 <span style={{ color: '#C53F3F', fontWeight: 900 }}>{a.eats}</span>
                </div>
              </div>
            </div>
          </PopIn>
        ))}
      </div>

      <FadeUp delay={920}>
        <div style={{
          marginTop: 16,
          padding: '14px 22px',
          borderLeft: `5px solid #C53F3F`,
          backgroundColor: 'rgba(197,63,63,0.08)',
        }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>
            六笔六个赛道 → 模型公司想成为<span style={{ color: '#C53F3F' }}>生产力公司</span>。
          </div>
        </div>
      </FadeUp>
    </Stage>
  );
};