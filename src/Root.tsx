import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {
  TOTAL_DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './config/timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="UpacaraTerakhir"
      component={Main}
      durationInFrames={TOTAL_DURATION_IN_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
