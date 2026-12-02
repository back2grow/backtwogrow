import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
import {Reel3, R3_TOTAL} from './Reel3';
import {Reel4, R4_TOTAL} from './Reel4';
export const FPS = 30;
export const Root: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={735} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel3" component={Reel3} durationInFrames={R3_TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Reel4" component={Reel4} durationInFrames={R4_TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
