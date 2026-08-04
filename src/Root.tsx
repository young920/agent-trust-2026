import React from 'react';
import { Composition, AbsoluteFill } from 'remotion';
import { Root } from './_root_helper';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AgentTrust"
        component={Root}
        durationInFrames={Math.ceil(384.63 * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};