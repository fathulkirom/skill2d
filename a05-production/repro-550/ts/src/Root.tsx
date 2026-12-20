import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
const Card: React.FC = () => <AbsoluteFill style={{backgroundColor:'#eee',justifyContent:'center',alignItems:'center'}}><div>TSX ROOT</div></AbsoluteFill>;
export const Root: React.FC = () => <Composition id="TsStatic" component={Card} width={640} height={360} fps={24} durationInFrames={1}/>;
