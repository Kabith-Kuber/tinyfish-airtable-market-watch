import React from 'react';
import {Composition} from 'remotion';
import {Film} from './film';
export const Root: React.FC = () => <Composition id="MarketWatch" component={Film} durationInFrames={2250} fps={30} width={1920} height={1080}/>;
