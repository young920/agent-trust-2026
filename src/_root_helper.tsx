import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import timeline from './timeline.json';
import text from './text.json';
import { scenes } from './scenes';

const FPS = 30;

export const Root: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F5F0E8' }}>
      {timeline.segments.map((seg: any, idx: number) => {
        const SceneComp = scenes[idx].component;
        const startFrame = Math.floor(seg.start * FPS);
        const durationFrames = Math.ceil(seg.duration * FPS);
        const audioFile = staticFile(`audio/${seg.id}.mp3`);
        return (
          <Sequence
            key={seg.id}
            from={startFrame}
            durationInFrames={durationFrames}
            name={seg.id}
          >
            <AbsoluteFill>
              <SceneComp
                segId={seg.id}
                segIndex={idx}
                text={(text.segments as any[])[idx].text}
                startTime={seg.start}
                segDuration={seg.duration}
              />
            </AbsoluteFill>
            <Audio src={audioFile} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};