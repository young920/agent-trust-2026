import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import config from '../scene_config.json';
import { Stage, FadeUp, PopIn, SlideIn, DrawLine } from './_layout';

export const S07: React.FC<{ segIndex: number; segId?: string; text?: string; startTime?: number; segDuration?: number }> = ({ segIndex, segId, startTime }) => {
  const cfg = config.segments[7];
  // s07 段起 181.8s, 三档在 184.5~204.5 (段内 2.7s~22.7s = 81~681 帧)
  const tiers = [
    {
      name: 'Electron',
      desc: '本地文件系统、剪贴板、通知——什么权限都有。',
      tag: '全权限',
      delay: 90,
      barLen: 100,
      barColor: '#1a1a1a',
    },
    {
      name: 'Tauri',
      desc: 'Webview 加 Rust，更轻更快。',
      tag: 'Web+Rust',
      delay: 360,
      barLen: 70,
      barColor: '#C53F3F',
    },
    {
      name: 'Sandbox',
      desc: '浏览器加 WASM，安全但受限。',
      tag: '受限',
      delay: 540,
      barLen: 40,
      barColor: '#6b6b6b',
    },
  ];

  return (
    <Stage segIndex={segIndex} segId={segId || 's07'} startTime={startTime || 0} eyebrow={cfg.eyebrow}>
      <FadeUp delay={4}>
        <div style={{
          fontSize: 22, fontWeight: 700, color: '#C53F3F',
          letterSpacing: '0.16em', textTransform: 'uppercase',
          marginBottom: 16,
        }}>{cfg.eyebrow}</div>
      </FadeUp>

      <FadeUp delay={8}>
        <h1 style={{
          fontSize: 86, fontWeight: 900, lineHeight: 1.05,
          letterSpacing: '-0.035em', margin: 0,
          color: '#1a1a1a',
        }}>
          能力边界由什么决定？<br />
          <span style={{ color: '#C53F3F' }}>环境。</span>
        </h1>
      </FadeUp>

      <DrawLine delay={20} duration={22} width={1100} height={3} style={{ marginTop: 28, marginBottom: 32 }} />

      {/* 三档对比 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {tiers.map((t, i) => (
          <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ minWidth: 180 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: t.barColor, letterSpacing: '-0.02em' }}>{t.name}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6b6b', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>{t.tag}</div>
            </div>
            <div style={{ flex: 1 }}>
              <PopIn delay={t.delay} damping={10}>
                <div style={{
                  width: `${t.barLen}%`,
                  height: 36,
                  backgroundColor: t.barColor,
                  display: 'flex', alignItems: 'center', paddingLeft: 16,
                  color: '#F5F0E8',
                  fontSize: 14, fontWeight: 600,
                }}>
                  {t.desc}
                </div>
              </PopIn>
            </div>
          </div>
        ))}
      </div>

      <FadeUp delay={800}>
        <div style={{
          marginTop: 36,
          padding: '14px 22px',
          borderLeft: `5px solid #C53F3F`,
          backgroundColor: 'rgba(197,63,63,0.08)',
        }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#1a1a1a', letterSpacing: '-0.01em' }}>
            1% 的环境差异 → 长任务里放大成常态。<br />
            <span style={{ color: '#C53F3F' }}>减少隐式依赖、减少隐式权限</span>。
          </div>
        </div>
      </FadeUp>
    </Stage>
  );
};