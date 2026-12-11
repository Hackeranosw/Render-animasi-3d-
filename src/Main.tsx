import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {THEME} from './config/theme';
import {getActiveShot} from './config/timeline';
import {PostFX} from './components/effects/PostFX';
import {FilmOverlay} from './components/effects/FilmOverlay';
import {AudioTrack} from './components/AudioTrack';
import {Shot01, Shot02, Shot03, Shot04} from './scenes/Shots01to04';
import {Shot05, Shot06, Shot07, Shot08} from './scenes/Shots05to08';
import {Shot09, Shot10, Shot11, Shot12} from './scenes/Shots09to12';

const ShotRouter: React.FC<{shotId: number; localFrame: number; durationInFrames: number}> = ({
  shotId,
  localFrame,
  durationInFrames,
}) => {
  switch (shotId) {
    case 1:
      return <Shot01 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 2:
      return <Shot02 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 3:
      return <Shot03 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 4:
      return <Shot04 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 5:
      return <Shot05 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 6:
      return <Shot06 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 7:
      return <Shot07 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 8:
      return <Shot08 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 9:
      return <Shot09 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 10:
      return <Shot10 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 11:
      return <Shot11 localFrame={localFrame} durationInFrames={durationInFrames} />;
    case 12:
    default:
      return <Shot12 localFrame={localFrame} durationInFrames={durationInFrames} />;
  }
};

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const {shot, localFrame} = getActiveShot(frame);

  return (
    <AbsoluteFill style={{backgroundColor: THEME.colors.nightSky}}>
      {/* Satu WebGL context untuk seluruh 4214 frame agar stabil saat render panjang */}
      <ThreeCanvas
        width={width}
        height={height}
        
        dpr={1}
        camera={{position: [0, 2, 8], fov: 40, near: 0.1, far: 120}}
      >
        <color attach="background" args={[THEME.colors.nightSky]} />
        <ShotRouter
          shotId={shot.id}
          localFrame={localFrame}
          durationInFrames={shot.durationInFrames}
        />
        <PostFX />
      </ThreeCanvas>

      {/* Vignette, Film Grain 3%, Title Card, dan Fade to Black */}
      <FilmOverlay
        frame={frame}
        shotId={shot.id}
        localFrame={localFrame}
        shotDuration={shot.durationInFrames}
      />

      {/* Voice Over utama + 32 track SFX horor di dalam Sequence */}
      <AudioTrack />
    </AbsoluteFill>
  );
};
