import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {THEME} from '../../config/theme';
import {TOTAL_DURATION_IN_FRAMES} from '../../config/timeline';

interface FilmOverlayProps {
  frame: number;
  shotId: number;
  localFrame: number;
  shotDuration: number;
}

/**
 * Overlay 2D sinematik: Vignette, Film Grain 3% deterministik, Title Card, dan Fade-to-Black.
 */
export const FilmOverlay: React.FC<FilmOverlayProps> = ({
  frame,
  shotId,
  localFrame,
  shotDuration,
}) => {
  // Opening fade-in (0.8 detik pertama)
  const introBlackOpacity = interpolate(frame, [0, 24], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Title card pada Shot 1 (detik 1.2 - 6.8)
  const titleOpacity =
    shotId === 1
      ? interpolate(localFrame, [30, 60, 175, 215], [0, 0.92, 0.92, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Fade to black di akhir Shot 12 (1.8 detik terakhir)
  const outroBlackOpacity = interpolate(
    frame,
    [TOTAL_DURATION_IN_FRAMES - 54, TOTAL_DURATION_IN_FRAMES - 12],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    },
  );

  // Teks penutup samar setelah fade-to-black
  const endQuoteOpacity = interpolate(
    frame,
    [TOTAL_DURATION_IN_FRAMES - 38, TOTAL_DURATION_IN_FRAMES - 18, TOTAL_DURATION_IN_FRAMES - 2],
    [0, 0.85, 0.85],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  // Flash putih/merah sangat tipis di stinger Shot 7 (frame 15-22 lokal)
  const stingerFlash =
    shotId === 7
      ? interpolate(localFrame, [14, 17, 25], [0, 0.28, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Seed grain deterministik berubah tiap frame
  const grainSeed = (frame % 60) + 1;

  // Transisi dip-to-black tipis antar beberapa perubahan waktu (misal malam -> pagi Shot 11)
  const morningTransition =
    shotId === 11
      ? interpolate(localFrame, [0, 14], [0.85, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const nightReturnTransition =
    shotId === 12
      ? interpolate(localFrame, [0, 12], [0.85, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const blackCurtain = Math.max(
    introBlackOpacity,
    outroBlackOpacity,
    morningTransition,
    nightReturnTransition,
  );

  // Supress unused warning
  void shotDuration;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* Vignette sinematik */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(2,6,10,${THEME.effects.vignetteOpacity}) 100%)`,
        }}
      />

      {/* Film grain 3% deterministik via SVG feTurbulence */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: THEME.effects.filmGrainOpacity,
          mixBlendMode: 'overlay',
        }}
      >
        <filter id="horrorGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed={grainSeed}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#horrorGrain)" />
      </svg>

      {/* Stinger flash singkat pada Shot 7 */}
      {stingerFlash > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(180, 225, 235, 1)',
            opacity: stingerFlash,
          }}
        />
      )}

      {/* Title Card pada Shot 1 */}
      {titleOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: titleOpacity,
            transform: `translateY(${interpolate(localFrame, [30, 190], [10, -6], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: '0.26em',
              color: '#dce8ea',
              textShadow: '0 0 28px rgba(40, 122, 140, 0.65), 0 6px 24px rgba(0,0,0,0.9)',
              textTransform: 'uppercase',
            }}
          >
            {THEME.title}
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 22,
              letterSpacing: '0.28em',
              color: '#8fb4be',
              textShadow: '0 2px 12px rgba(0,0,0,0.95)',
              textTransform: 'uppercase',
            }}
          >
            {THEME.subtitle}
          </div>
        </div>
      )}

      {/* Black curtain untuk intro, transisi waktu, & fade-to-black penutup */}
      {blackCurtain > 0.005 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#000000',
            opacity: blackCurtain,
          }}
        />
      )}

      {/* Teks penutup di layar hitam */}
      {endQuoteOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: endQuoteOpacity,
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontSize: 44,
              letterSpacing: '0.22em',
              color: '#c8d9dc',
              textShadow: '0 0 20px rgba(40, 122, 140, 0.5)',
            }}
          >
            {THEME.endQuote}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
