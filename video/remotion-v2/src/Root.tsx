import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
export const FPS = 30;
export const Root: React.FC = () => (
  <Composition id="Reel" component={Reel} durationInFrames={735} fps={FPS} width={1080} height={1920} />
);
