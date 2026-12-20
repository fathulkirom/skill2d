import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, registerRoot, staticFile, useCurrentFrame} from 'remotion';
const Static = () => <AbsoluteFill style={{backgroundColor:'#f0ead8',justifyContent:'center',alignItems:'center'}}><div style={{fontFamily:'Georgia,serif',fontSize:100,color:'#273746'}}>STATIC</div></AbsoluteFill>;
const Animated = () => {const f=useCurrentFrame(); return <AbsoluteFill style={{backgroundColor:'#f0ead8',justifyContent:'center',alignItems:'center'}}><div style={{fontFamily:'Georgia,serif',fontSize:72,color:'#273746',transform:`translateX(${Math.sin(f/8)*120}px)`}}>FRAME {f}</div></AbsoluteFill>};
const Asset = () => <AbsoluteFill style={{backgroundColor:'#d9e6df',justifyContent:'center',alignItems:'center'}}><Img src={staticFile('mark.svg')} style={{width:160,height:160}}/><div style={{fontSize:28}}>LOCAL SVG LOADED</div></AbsoluteFill>;
const WithAudio = () => <AbsoluteFill style={{backgroundColor:'#273746',justifyContent:'center',alignItems:'center'}}><div style={{fontSize:64,color:'white'}}>AUDIO LOADED</div><Audio src={staticFile('test-tone.wav')} volume={0.7}/></AbsoluteFill>;
const Root = () => <><Composition id="Static" component={Static} width={640} height={360} fps={24} durationInFrames={1}/><Composition id="Animated" component={Animated} width={640} height={360} fps={24} durationInFrames={48}/><Composition id="Asset" component={Asset} width={640} height={360} fps={24} durationInFrames={24}/><Composition id="Audio" component={WithAudio} width={640} height={360} fps={24} durationInFrames={48}/></>;
registerRoot(Root);
