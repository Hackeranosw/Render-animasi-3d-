import React from 'react';
import {EffectComposer, Bloom, DepthOfField} from '@react-three/postprocessing';
import {THEME} from '../../config/theme';

interface PostFXProps {
  focusDistance?: number;
  focalLength?: number;
  bokehScale?: number;
}

export const PostFX: React.FC<PostFXProps> = ({
  focusDistance = 0.02,
  focalLength = 0.04,
  bokehScale = 2.2,
}) => {
  if (!THEME.effects.enablePostProcessing) {
    return null;
  }

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={THEME.effects.bloomIntensity}
        luminanceThreshold={THEME.effects.bloomThreshold}
        luminanceSmoothing={0.25}
        mipmapBlur
      />
      {THEME.effects.enableDOF ? (
        <DepthOfField
          focusDistance={focusDistance}
          focalLength={focalLength}
          bokehScale={bokehScale}
        />
      ) : (
        <></>
      )}
    </EffectComposer>
  );
};
