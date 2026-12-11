import React from 'react';
import {Audio, Sequence, interpolate, staticFile} from 'remotion';
import {SFX_CUES} from '../config/sfx';
import {THEME} from '../config/theme';
import {VIDEO_FPS, TOTAL_DURATION_IN_FRAMES} from '../config/timeline';

/**
 * Menggabungkan Voice Over utama (volume 1.0) dan seluruh SFX horor (volume 0.25 - 0.35)
 * menggunakan <Audio> di dalam <Sequence> dengan fade-in/fade-out halus agar bebas klik audio.
 */
export const AudioTrack: React.FC = () => {
  return (
    <>
      {THEME.audio.enableVoiceover && (
        <Audio
          src={staticFile('voiceover.mp3')}
          volume={THEME.audio.voiceoverVolume}
        />
      )}

      {THEME.audio.enableSfx &&
        SFX_CUES.map((cue) => {
          const from = Math.round(cue.startSec * VIDEO_FPS);
          const endFrame = Math.min(
            TOTAL_DURATION_IN_FRAMES,
            Math.round(cue.endSec * VIDEO_FPS),
          );
          const durationInFrames = Math.max(1, endFrame - from);
          const fadeInFrames = Math.max(1, Math.round((cue.fadeInSec ?? 0.2) * VIDEO_FPS));
          const fadeOutFrames = Math.max(1, Math.round((cue.fadeOutSec ?? 0.2) * VIDEO_FPS));
          const targetVol = cue.volume * THEME.audio.sfxMasterMultiplier;

          return (
            <Sequence
              key={cue.id}
              from={from}
              durationInFrames={durationInFrames}
              name={`SFX Shot ${cue.shot}: ${cue.id}`}
            >
              <Audio
                src={staticFile(cue.file)}
                volume={(f) => {
                  const fadeIn = interpolate(f, [0, fadeInFrames], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                  const fadeOut = interpolate(
                    f,
                    [Math.max(fadeInFrames, durationInFrames - fadeOutFrames), durationInFrames],
                    [1, 0],
                    {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    },
                  );
                  return targetVol * Math.min(fadeIn, fadeOut);
                }}
              />
            </Sequence>
          );
        })}
    </>
  );
};
