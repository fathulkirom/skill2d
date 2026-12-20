import {AbsoluteFill, Audio, Composition, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const W = 1920;
const H = 1080;
const ink = '#20313a';
const paper = '#f3ead8';
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => Easing.bezier(0.22, 0.72, 0.18, 1)(clamp01(x));
const mix = (a: number, b: number, x: number) => a + (b - a) * x;
const fade = (f: number, a: number, b: number) => smooth((f - a) / Math.max(1, b - a));

export function Grain(){return <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0,pointerEvents:'none',opacity:.11,mixBlendMode:'multiply'}}><defs><pattern id="grain" width="53" height="53" patternUnits="userSpaceOnUse"><circle cx="6" cy="8" r="1" fill="#594a3a"/><circle cx="35" cy="19" r=".7" fill="#594a3a"/><circle cx="18" cy="42" r=".8" fill="#594a3a"/><path d="M42 46h5M8 28h4" stroke="#594a3a" strokeWidth=".7"/></pattern></defs><rect width={W} height={H} fill="url(#grain)"/></svg>}

function Definitions(){return <defs>
  <linearGradient id="wall" x2="0" y2="1"><stop stopColor="#e8d7b7"/><stop offset="1" stopColor="#b69d7a"/></linearGradient>
  <linearGradient id="windowNight" x2="0" y2="1"><stop stopColor="#19374a"/><stop offset=".65" stopColor="#416a74"/><stop offset="1" stopColor="#d09a61"/></linearGradient>
  <linearGradient id="coatNaya" x2=".9" y2="1"><stop stopColor="#517b80"/><stop offset="1" stopColor="#294b58"/></linearGradient>
  <linearGradient id="coatAri" x2=".8" y2="1"><stop stopColor="#a9573e"/><stop offset="1" stopColor="#673a37"/></linearGradient>
  <linearGradient id="wood" x2="0" y2="1"><stop stopColor="#9b704c"/><stop offset="1" stopColor="#49382f"/></linearGradient>
  <radialGradient id="lamp"><stop stopColor="#ffe0a1" stopOpacity=".72"/><stop offset="1" stopColor="#efae58" stopOpacity="0"/></radialGradient>
  <radialGradient id="vignette"><stop offset=".48" stopColor="#111a20" stopOpacity="0"/><stop offset="1" stopColor="#111a20" stopOpacity=".52"/></radialGradient>
  <filter id="blur18"><feGaussianBlur stdDeviation="18"/></filter>
  <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
  <pattern id="rainGlass" width="46" height="62" patternUnits="userSpaceOnUse"><path d="M15 2 4 35M39 19 31 48" stroke="#d2e0dc" strokeWidth="2" opacity=".5"/></pattern>
</defs>}

export function Cup({x=0,y=0,angle=0,fill='#efe3cc',liquid=0.4,scale=1}:{x?:number;y?:number;angle?:number;fill?:string;liquid?:number;scale?:number}){return <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${angle} 42 48)`} stroke={ink} strokeLinejoin="round">
  <path d="M12 23Q42 31 73 23L65 82Q43 96 20 82Z" fill={fill} strokeWidth="5"/><ellipse cx="42" cy="24" rx="31" ry="8" fill="#fff6e5" strokeWidth="4"/><ellipse cx="42" cy="26" rx="24" ry="5" fill="#7b4c34" stroke="none" opacity={liquid}/><path d="M72 36q35-4 31 22-2 19-34 17" fill="none" strokeWidth="7"/><path d="M23 48v22" stroke="#fff5e3" strokeWidth="3" opacity=".65"/>
</g>}

export type CupState={x:number;y:number;angle:number};
const waterCycleLabels=['Evaporation','Condensation','Precipitation','Runoff','Collection'];
function PaperBoat({x,y,scale=1,drift=0}:{x:number;y:number;scale?:number;drift?:number}){return <g transform={`translate(${x+drift} ${y}) scale(${scale})`} stroke="#293b42" strokeWidth="5" strokeLinejoin="round"><path d="M0 18Q72 40 150 18L127 58Q73 74 22 57Z" fill="#d7c38f"/><path d="M21 18 71-26 127 18M71-26v48M21 18l51 18 55-18" fill="none" stroke="#9f7654" strokeWidth="4"/><path d="M72-26v44" stroke="#f2e2bd" strokeWidth="3"/></g>}
function Sketchbook({x,y,open=1}:{x:number;y:number;open?:number}){return <g transform={`translate(${x} ${y})`} opacity={open}><path d="M0 0q56-16 112 0v76Q56 61 0 78z" fill="#d4c39d" stroke="#27383b" strokeWidth="5"/><path d="M112 0q57-16 112 0v78q-56-18-112-2z" fill="#efe2c3" stroke="#27383b" strokeWidth="5"/><path d="M125 15q44-18 81-4M126 30q34-13 68-4M16 23q34-12 69-4" fill="none" stroke="#7c948a" strokeWidth="3"/><path d="M20 57q28-30 59 0" fill="none" stroke="#bb714c" strokeWidth="5"/></g>}

function WindowScene({night=true,rain=0,light=0.4}:{night?:boolean;rain?:number;light?:number}){const f=useCurrentFrame();return <g>
  <rect x="1030" y="102" width="690" height="472" rx="8" fill="#604a3c" stroke="#dfbd8b" strokeWidth="17"/>
  <rect x="1052" y="123" width="646" height="430" fill="url(#windowNight)"/>
  <circle cx="1570" cy="204" r="45" fill="#f2d59e" opacity={night?.72:.25}/>
  <path d="M1053 377Q1160 334 1270 368T1490 366 1698 347V553H1053Z" fill="#34575e"/>
  <path d="M1053 452Q1176 409 1310 440T1512 435 1698 418V553H1053Z" fill="#263f4c"/>
  <path d="M1053 511Q1180 475 1332 493T1560 481 1698 474" fill="none" stroke="#d8a76b" strokeWidth="8" opacity={light}/>
  <path d="M1368 123v430M1053 336h645" stroke="#cfad7f" strokeWidth="12"/>
  {rain>0&&<><rect x="1053" y="123" width="646" height="430" fill="url(#rainGlass)" opacity={rain}/>{Array.from({length:20},(_,i)=>{const x=1060+(i*137)%620;const y=132+((i*73+f*4)%(395));return <path key={i} d={`M${x} ${y}l-9 29`} stroke="#deebe6" strokeWidth="2" opacity={rain*.5}/ >})}</>}
</g>}

export function Cafe({night=true,rain=0,light=0.4,street=false}:{night?:boolean;rain?:number;light?:number;street?:boolean}){const f=useCurrentFrame();return <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
  <Definitions/>
  <rect width={W} height={H} fill={street?'#233943':'#50423a'}/>
  <rect width={W} height="710" fill={street?'#566d70':'url(#wall)'}/>
  <path d="M0 708H1920V1080H0Z" fill={street?'#26363c':'#57453b'}/>
  {!street&&<><path d="M70 0h46v716H70zM846 0h37v716h-37z" fill="#6c5344"/><path d="M116 0h11v714h-11zM883 0h9v714h-9z" fill="#e7c99d" opacity=".36"/><WindowScene night={night} rain={rain} light={light}/><rect x="218" y="182" width="250" height="198" rx="5" fill="#b69b75" stroke="#604839" strokeWidth="13"/><rect x="232" y="196" width="222" height="170" fill="#364c51"/><path d="M255 343q40-98 85-32 48-93 87 28" fill="none" stroke="#d9b878" strokeWidth="7"/><circle cx="343" cy="254" r="34" fill="#d49360"/><path d="M275 319q75-45 141 0" fill="none" stroke="#c9d1bd" strokeWidth="5"/><path d="M190 383h305" stroke="#d4c29f" strokeWidth="5" opacity=".5"/><path d="M553 0v142" stroke="#553e34" strokeWidth="7"/><path d="M498 143q56-78 112 0z" fill="#b98556" stroke="#584337" strokeWidth="8"/><ellipse cx="554" cy="187" rx="180" ry="132" fill="url(#lamp)" opacity={light*.55} filter="url(#blur18)"/><circle cx="554" cy="154" r="15" fill="#ffe7ae" opacity={light}/><path d="M958 608h210v24H958z" fill="#644a3d"/><path d="M987 589h152v19H987z" fill="#8d6a49"/><path d="M1012 587q6-37 29-41h47q23 7 28 41" fill="#354e50" stroke="#252f32" strokeWidth="7"/><path d="M967 644h192" stroke="#d5b17a" strokeWidth="5" opacity=".6"/><path d="M0 936q410-22 780 4t1140-8M0 1007q490-18 892 8t1028-5" fill="none" stroke="#d8b88f" strokeWidth="3" opacity=".23"/><path d={`M0 862q410-25 770 4t1150-6`} fill="none" stroke="#f4ce91" strokeWidth="5" opacity={.12+light*.25}/><path d={`M${450+Math.sin(f/24)*8} 742v205m68-198v190`} stroke="#392f2d" strokeWidth="8" opacity=".45"/><path d="M430 736q64-25 112 0l-8 22h-96z" fill="#72533e" stroke="#302e2b" strokeWidth="6"/></>}
  {street&&<><path d="M0 566h1920v148H0z" fill="#46595d"/>{Array.from({length:11},(_,i)=><g key={i} opacity=".82"><path d={`M${i*196-60} 0v${300+(i%3)*54}`} stroke="#b3a083" strokeWidth="5"/><path d={`M${i*196-43} ${300+(i%3)*54}h88l-12 168h-68z`} fill="#53666a"/></g>)}<path d="M0 804q420-45 850-2t1070-9" fill="none" stroke="#dfb878" strokeWidth="7" opacity=".48"/></>}
  <ellipse cx={street?510:1095} cy="706" rx="430" ry="210" fill="url(#lamp)" opacity={light}/>
  <path d="M0 742Q480 710 960 740T1920 737V1080H0Z" fill={street?'#304149':'url(#wood)'}/>
  <path d="M0 742q480-32 960-2t960-3" fill="none" stroke="#2c302f" strokeWidth="17"/>
</svg>}

export function Character({x,y,scale=1,role='naya',walk=0,reach=0,handLift=0,handTravel=0,lean=0,headTurn=0,emotion='quiet',gaze=0,wet=0}:{x:number;y:number;scale?:number;role?:'naya'|'ari';walk?:number;reach?:number;handLift?:number;handTravel?:number;lean?:number;headTurn?:number;emotion?:'quiet'|'sad'|'warm'|'surprised'|'focused';gaze?:number;wet?:number}){
  const f=useCurrentFrame();
  const coat=role==='naya'?'url(#coatNaya)':'url(#coatAri)';
  const skin=role==='naya'?'#a9684e':'#c88966';
  const hair=role==='naya'?'#292827':'#382923';
  const scarf=role==='naya'?'#dfb36e':'#496a61';
  const cycle=f/8+(role==='ari'?.45:0);
  const breath=Math.sin(f/33+(role==='ari'?1.1:0));
  const blinkPhase=(f+(role==='naya'?21:68))%117;
  const blink=blinkPhase<5?Math.sin(Math.PI*blinkPhase/5):0;
  const stride=Math.sin(cycle)*walk;
  const lift=Math.abs(Math.cos(cycle))*walk;
  const nearElbowX=66+reach*68+stride*22;
  const nearElbowY=-326-reach*14;
  const nearHandX=78+reach*130+handTravel*100+stride*38;
  const nearHandY=-260-reach*60-handLift*67;
  const brow=emotion==='surprised'?-11:emotion==='sad'?10:emotion==='warm'?-3:0;
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="0" cy="-5" rx="122" ry="22" fill="#0f1a20" opacity=".26"/>
    <g transform={`translate(0 ${-lift*13+breath*1.8}) rotate(${lean+stride*2+breath*.55} 0 -252)`}>
      <path d={`M-38 -238Q-62 -192 ${-54+stride*28} -110L${-75+stride*45} -20Q-33 -8 0 -23L-6 -129Q14 -168 30 -211Z`} fill={role==='naya'?'#243b4c':'#332e31'} strokeWidth="8"/>
      <path d={`M14 -238Q58 -198 ${64-stride*25} -122L${78-stride*40} -22Q42 -8 16 -22L8 -132Q-5 -179 -18 -214Z`} fill="#344a55" strokeWidth="8"/>
      <path d={`M-78 -24q-50 8-67 22-8 9 1 15h104q18-8 3-21l-16-16z`} fill="#292725" strokeWidth="7"/>
      <path d={`M25 -24q31 6 57 21 12 10 3 16H-21q-11-8 0-19z`} fill="#292725" strokeWidth="7"/>
      <path d="M-78 -443Q-102 -431-108 -386L-92 -258Q-48 -228 0 -236 54 -229 98 -260L109 -388Q101 -430 75 -443L42 -462H-41Z" fill={coat} strokeWidth="9"/>
      <path d="M-38 -442l35 63 38-62 22 17-15 72-49-20-52 25-20-55z" fill={scarf} strokeWidth="6"/>
      <path d="M-4 -378v135M-83 -286q74 18 159-1" fill="none" stroke="#e8cb99" strokeWidth="4" opacity=".45"/>
      <path d="M-78 -420Q-121 -389-125 -330L-121 -292" fill="none" stroke={role==='naya'?'#476a73':'#904f3e'} strokeWidth="32"/>
      <path d="M-78 -420Q-121 -389-125 -330L-121 -292" fill="none" stroke={ink} strokeWidth="7"/>
      <path d={`M74 -419Q104 -389 ${nearElbowX} ${nearElbowY}L${nearHandX} ${nearHandY}`} fill="none" stroke={role==='naya'?'#406a73':'#844a3b'} strokeWidth="34"/>
      <path d={`M74 -419Q104 -389 ${nearElbowX} ${nearElbowY}L${nearHandX} ${nearHandY}`} fill="none" stroke={ink} strokeWidth="7"/>
      <g transform={`translate(${nearHandX} ${nearHandY}) rotate(${reach*20})`} fill={skin} strokeWidth="5"><path d="M-10-5q8-16 22-10l8 9-8 24q-11 9-23 0z"/><path d="M10 2l12 6M6 8l12 10M0 10l9 13" fill="none" stroke={skin} strokeWidth="5"/></g>
      <path d="M-24 -464h48v50q-21 22-48 0z" fill={skin} strokeWidth="6"/>
      <g transform={`rotate(${headTurn} 0 -540)`}>
        <path d="M-62 -605Q-55 -678 4 -675 63 -669 67 -605L59 -522Q48 -478 7 -474-39 -480-57 -523z" fill={skin} strokeWidth="8"/>
        {role==='naya'?<path d="M-65 -610Q-78 -678-12 -692 54 -703 72 -650L64 -611Q42 -636 23 -630-2 -612-50 -623L-49 -574Q-69 -570-65 -610Z" fill={hair} strokeWidth="7"/>:<path d="M-64 -612Q-64 -687 6 -685 64 -675 70 -623L54 -606 43 -646Q8 -622-44 -633L-52 -585Z" fill={hair} strokeWidth="7"/>}
        {role==='naya'&&<path d="M-54 -640Q-69 -560-48 -521" fill="none" stroke={hair} strokeWidth="17"/>}
        {role==='ari'&&<path d="M-51 -536Q-47 -477 7 -472 58 -482 57 -536L36 -517Q8 -499-19 -521Z" fill={hair} strokeWidth="5"/>}
        <path d={`M-39 -577q16 ${brow-6} 31 -1M16 -578q15 ${brow-5} 30 1`} fill="none" stroke="#392c2a" strokeWidth="6"/>
        <ellipse cx={-23+gaze} cy="-562" rx="5" ry={Math.max(.8,7*(1-blink))} fill="#252422"/><ellipse cx={31+gaze} cy="-562" rx="5" ry={Math.max(.8,7*(1-blink))} fill="#252422"/>
        <path d="M0 -559q-8 19-7 25l13 3" fill="none" stroke="#824f3d" strokeWidth="4"/>
        {emotion==='sad'?<path d="M-16 -513q16-14 35-2" fill="none" stroke="#713f38" strokeWidth="5"/>:emotion==='warm'?<path d="M-17 -516q16 17 37 1" fill="none" stroke="#713f38" strokeWidth="5"/>:emotion==='surprised'?<ellipse cx="4" cy="-514" rx="8" ry="12" fill="#713f38"/>:<path d="M-15 -513q16 2 35 0" fill="none" stroke="#713f38" strokeWidth="5"/>}
        <path d="M-45 -539q8 8 15 5M31 -535q9 2 16-4" fill="none" stroke="#be765d" strokeWidth="5" opacity=".45"/>
      </g>
      <path d="M-82 -409l-14 103m194-105 13 97" stroke="#d8c49d" strokeWidth="4" opacity=".35"/>
      {wet>0&&<g fill="none" stroke="#adc6c3" strokeWidth="3" opacity={wet*.7}><path d="M-74 -394l-8 24m112-45-7 22M81-367l-9 20"/></g>}
    </g>
  </g>
}

export function Title({eyebrow,title,sub='',top}:{eyebrow:string;title:string;sub?:string;top?:number}){const f=useCurrentFrame();const opacity=fade(f,0,8)*(1-fade(f,42,70));return <div style={{position:'absolute',right:92,top:top??100,width:720,textAlign:'right',color:paper,textShadow:'0 3px 20px #1119',opacity,transform:`translateY(${(1-opacity)*14}px)`,pointerEvents:'none'}}><div style={{display:'inline-block',padding:'22px 26px',background:'linear-gradient(270deg, #17252ddd, #17252d88 82%, transparent)',borderRight:'3px solid #d8ad73'}}><div style={{font:'600 15px/1.2 Georgia,serif',letterSpacing:5,color:'#e5bc7e',marginBottom:10}}>{eyebrow}</div><div style={{font:'500 43px/1.06 Georgia,serif',letterSpacing:1.3}}>{title}</div>{sub&&<div style={{font:'18px/1.35 Georgia,serif',marginTop:9,opacity:.9,maxWidth:620,marginLeft:'auto'}}>{sub}</div>}</div></div>}
export function FrameLabel({text}:{text:string}){return <div style={{position:'absolute',left:92,top:56,color:'#f0d5a8',font:'600 13px/1 Georgia,serif',letterSpacing:5,opacity:.8}}>{text}</div>}
function LightPool({x,y=705,opacity=.6}:{x:number;y?:number;opacity?:number}){return <ellipse cx={x} cy={y} rx="420" ry="220" fill="url(#lamp)" opacity={opacity} filter="url(#blur18)"/>}

function T01(){const f=useCurrentFrame();const t=f/191;const x=mix(390,955,smooth(t));const walk=t<.75?.54*(1-fade(t,.65,.78)):0;const settle=fade(t,.68,.83);const lean=mix(7,1,settle);const reach=fade(t,.76,.94);const gaze=mix(-7,8,settle);return <AbsoluteFill style={{background:'#26383d',overflow:'hidden'}}><Cafe night={true} rain={.22} light={.7}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><LightPool x={1110} opacity={.72}/><path d="M1450 740h260v5h-260z" fill="#f2c17c" opacity=".4"/><path d={`M${1060+reach*34} ${450-reach*10}q18 28 35 4`} fill="none" stroke="#dce8df" strokeWidth="5" opacity={reach*.75}/><Character x={x} y={1010} scale={1.14} role="naya" walk={walk} lean={lean} reach={reach*.65} headTurn={settle*-5} gaze={gaze} emotion={settle>.6?'warm':'quiet'} wet={.25}/></svg><FrameLabel text="A05 / T01 · CHARACTER DESIGN + NATURAL MOVEMENT"/><Title top={105} eyebrow="SHOT 01 / THE ARRIVAL" title="A SMALL LIGHT, KEPT" sub="Naya crosses the rainlit room, slows at the window, and lets the warmth catch up."/><Grain/></AbsoluteFill>}

function T02(){const f=useCurrentFrame();const look=fade(f,45,96);const soften=fade(f,80,162);return <AbsoluteFill style={{background:'#202e35',overflow:'hidden'}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}><Definitions/><rect width={W} height={H} fill="#24333a"/><rect x="0" y="0" width={W} height="690" fill="#384a4c"/><circle cx="1450" cy="260" r="300" fill="url(#lamp)"/><path d="M0 694q460-70 920 0t1000-12v398H0z" fill="#18252a"/><path d="M510 1080Q530 550 640 434q170-135 420 3 100 120 132 643z" fill="url(#coatNaya)" stroke={ink} strokeWidth="12"/><path d="M692 420q-32-70-24-176 9-148 164-159 154 12 164 161 5 107-43 189-65 88-133 78-83-5-128-93z" fill="#a9684e" stroke={ink} strokeWidth="13"/><path d="M666 255q-14-190 164-205 178 9 186 157l-22 60q-30-61-84-74-59-10-106-52-34 63-141 73z" fill="#292827" stroke={ink} strokeWidth="12"/><path d={`M735 292q38 ${look*9} 71 0M852 292q35 ${look*8} 71 0`} fill="none" stroke="#352a2a" strokeWidth="9"/><ellipse cx={782+look*12} cy="304" rx="8" ry="10" fill="#252422"/><ellipse cx={900+look*12} cy="304" rx="8" ry="10" fill="#252422"/><path d="M841 305q-20 55-10 71l24 4" fill="none" stroke="#814f3f" strokeWidth="7"/><path d={`M811 411q34 ${-14*soften} 75 0`} fill="none" stroke="#6f3d39" strokeWidth="8"/><path d={`M719 ${280-3*soften}q34 ${-9-7*soften} 69 ${-6-5*soften}M856 ${273-3*soften}q34 ${-8-4*soften} 69 ${3-5*soften}`} fill="none" stroke="#3b2a28" strokeWidth="9"/><path d="M687 458q154 48 292-2" fill="none" stroke="#dfb36f" strokeWidth="26"/><rect width={W} height={H} fill="url(#vignette)"/></svg><FrameLabel text="A05 / T02 · ACTING + EMOTIONAL EXPRESSION"/><Title eyebrow="SHOT 02 / THE PAUSE" title="SHE CHOOSES TO STAY" sub="A guarded glance softens after the unheard offer."/><Grain/></AbsoluteFill>}

function T03(){const f=useCurrentFrame();const move=fade(f,12,175);const cameraX=mix(0,-170,move);const zoom=mix(1,1.14,move);const offer=fade(f,64,118);const cupX=mix(840,895,offer);const cupY=mix(604,597,offer);return <AbsoluteFill style={{background:'#22313a',overflow:'hidden'}}><div style={{position:'absolute',inset:0,transform:`translateX(${cameraX}px) scale(${zoom})`,transformOrigin:'50% 52%'}}><Cafe night rain={.12} light={.6}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/><LightPool x={1080}/><path d="M280 699Q806 650 1450 696l70 83H229z" fill="url(#wood)" stroke={ink} strokeWidth="12"/><path d="M350 769h1030l-42 272H399z" fill="#513b31" stroke={ink} strokeWidth="12"/><Character x={670} y={935} scale={.82} role="naya" emotion={offer>.55?'warm':'quiet'} reach={offer} handTravel={offer*.3} handLift={offer*.08} headTurn={-offer*7} gaze={offer*7}/><Character x={1162} y={930} scale={.82} role="ari" emotion={offer>.75?'warm':'quiet'} headTurn={-offer*4} gaze={-offer*5}/><Cup x={cupX} y={cupY} scale={.9} fill="#eadcc2"/><path d={`M${cupX+8} 690q8 11 19 0`} fill="none" stroke="#17252d" strokeWidth="8"/><path d={`M${cupX+8} 690q8 11 19 0`} fill="none" stroke="#a9684e" strokeWidth="5" opacity={offer}/></svg></div><FrameLabel text="A05 / T03 · CAMERA MOVEMENT + CINEMATOGRAPHY"/><Title eyebrow="SHOT 03 / A MOTIVATED PUSH" title="THE CAMERA FOLLOWS THE OFFER" sub="A slow push lands on the shared eyeline and the cup between them."/><Grain/></AbsoluteFill>}

export function T04Scene({cupStates,label='AUTHORED BASELINE'}:{cupStates?:CupState[];label?:string}){const f=useCurrentFrame();const reach=fade(f,32,92);const lift=fade(f,90,128);const manualAngle=interpolate(f,[92,112,135],[0,-8,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});const sim=cupStates?.[Math.min(191,f)];const state=sim?{x:sim.x-42,y:sim.y-48,angle:sim.angle}:{x:878+lift*90,y:600-lift*58,angle:manualAngle};const handTravel=clamp01((state.x-878)/90);const handLift=clamp01((600-state.y)/58);return <AbsoluteFill style={{background:'#27363d',overflow:'hidden'}}><Cafe night rain={.2} light={.64}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/><LightPool x={1010}/><path d="M340 715q520-58 1180-18l52 72H278z" fill="url(#wood)" stroke={ink} strokeWidth="12"/><path d="M374 778h1110l-50 230H422z" fill="#553f34" stroke={ink} strokeWidth="10"/><Character x={779} y={920} scale={.87} role="naya" emotion="focused" reach={reach} handTravel={handTravel} handLift={handLift}/><Character x={1405} y={920} scale={.87} role="ari" emotion="warm"/><Cup x={state.x} y={state.y} angle={state.angle} scale={.85} liquid={.55}/><path d={`M${state.x+28} ${state.y+75}q-8 17 0 24`} fill="none" stroke="#f6ede0" strokeWidth="3" opacity={lift*.65}/></svg><FrameLabel text={`A05 / T04 · PHYSICS + OBJECT CONTACT / ${label}`}/><Title eyebrow="SHOT 04 / CONTACT BEFORE LIFT" title="WEIGHT LEAVES THE TABLE" sub="The fingers close, the base clears the wood, and the wrist settles the cup."/><Grain/></AbsoluteFill>}
function T04(){return <T04Scene/>}

function Bicycle({x,y,scale=1}:{x:number;y:number;scale?:number}){const f=useCurrentFrame();const pedal=Math.sin(f/5);return <g transform={`translate(${x-(f*5)%330} ${y}) scale(${scale})`} stroke="#26383d" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="0" cy="0" r="52" stroke="#d8ded5" strokeWidth="6"/><circle cx="170" cy="0" r="52" stroke="#d8ded5" strokeWidth="6"/><path d="M0 0 58-69 94 0H0L45-7l47 7m-34-69h46m-46 0-24-17m78 17 21 19" stroke="#b9704e" strokeWidth="10"/><circle cx="91" cy="0" r="10" fill="#ddb278"/><path d={`M91 0l${32*Math.cos(f/5)} ${32*Math.sin(f/5)}m-17-39 29 0m-68-65h30`} stroke="#d7c8a8" strokeWidth="7"/><path d="M64-76Q75-127 115-118L140-83 110-66 86-66z" fill="#58777a" strokeWidth="7"/><path d="M77-113q-27-12-30 10l20 17m61-16 27 17" stroke="#a9684e" strokeWidth="11"/><circle cx="88" cy="-151" r="23" fill="#a9684e" strokeWidth="6"/><path d="M66-158q2-30 34-27 23 4 18 27l-20-10-21 9z" fill="#292827" strokeWidth="5"/><path d={`M88-65 91 ${-1+pedal*23} 52 ${-1-pedal*23} 88-65m6 0 28 0`} stroke="#26383d" strokeWidth="10"/></g>}
function T05(){const f=useCurrentFrame();const rain=0.25+0.55*fade(f,20,110);const wind=-1.8+Math.sin(f/28)*.25;const x=mix(1370,950,fade(f,10,175));return <AbsoluteFill style={{background:'#23363e',overflow:'hidden'}}><Cafe night={false} rain={rain} light={.36} street/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/><path d="M0 797q340-35 700 8t650-4 570 4v275H0z" fill="#263942"/><path d="M0 919q350-90 722-17t656-22 542-2" fill="none" stroke="#acc6c5" strokeWidth="18" opacity={.16+rain*.16}/><g transform={`translate(0 ${Math.sin(f/11)*8})`} opacity=".94"><Bicycle x={1620} y={767} scale={.94}/></g><g fill="#f0d5a8" opacity=".58">{Array.from({length:68},(_,i)=>{const xx=(i*83+f*(3.2+i%3)*wind*-1+W*2)%(W*2);const yy=(i*41+f*(5+i%4))%730;return <path key={i} d={`M${xx} ${yy}l${wind*8-5} 33`} stroke="#d9e5e1" strokeWidth={i%8===0?3:2} opacity={i%4===0?.42:.2}/>})}</g><Character x={x} y={938} scale={.92} role="naya" walk={.55} lean={-4} emotion="focused" wet={rain}/></svg><FrameLabel text="A05 / T05 · ENVIRONMENT + ATMOSPHERE"/><Title eyebrow="SHOT 05 / WEATHER HAS A DIRECTION" title="RAIN PUSHES THROUGH THE STREET" sub="Wind, canopy, coat and puddle response share one moving air mass."/><Grain/></AbsoluteFill>}

function T06(){const f=useCurrentFrame();const day=1-fade(f,32,180);const floorLight=mix(.02,.8,day);return <AbsoluteFill style={{background:'#23363d',overflow:'hidden'}}><Cafe night={true} rain={.1} light={floorLight}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/><ellipse cx={1120} cy="820" rx={mix(270,500,day)} ry={mix(120,235,day)} fill={day?'#edc583':'#91bfd0'} opacity={mix(.10,.62,day)} filter="url(#blur18)"/><path d="M1140 700l330-120 104 132-401 86z" fill={day?'#edc27b':'#b7ced0'} opacity={mix(.1,.23,day)}/><path d="M0 838q450-27 870 8t1050-2" fill="none" stroke={day?'#e8bd7c':'#8eb4c3'} strokeWidth="8" opacity={mix(.14,.62,day)}/><Character x={760} y={930} scale={.9} role="naya" emotion="warm"/><Cup x={1000} y={651} scale={.9}/></svg><FrameLabel text="A05 / T06 · LIGHT + SHADOW + REFLECTION"/><Title eyebrow="SHOT 06 / THE SAME ROOM, A CHANGED SKY" title="COLOUR CARRIES THE TURN" sub="The dawn window replaces the lamp as key light; reflections keep the room grounded."/><Grain/></AbsoluteFill>}

export function WaterDiagram({positions,label='AUTHORED LAYOUT'}:{positions?:number[];label?:string}){const f=useCurrentFrame();const progress=fade(f,18,154);const manualX=[265,612,960,1308,1655];const nodes=waterCycleLabels.map((name,i)=>({label:name,x:positions?.[i]??manualX[i]}));const y=492;return <AbsoluteFill style={{background:'#edf0e9',overflow:'hidden'}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}><rect width={W} height={H} fill="#edf0e9"/><rect width={W} height="204" fill="#2f4e56"/><text x="104" y="103" fill="#f4e7ca" fontSize="49" fontFamily="Georgia,serif">A RAINDROP’S ROUTE</text><text x="108" y="153" fill="#cdd9d1" fontSize="20" fontFamily="Arial,sans-serif" letterSpacing="3">FIVE LINKED PROCESSES / WATER CIRCULATES THROUGH THE LANDSCAPE</text><path d={`M${nodes[0].x+78} ${y}C470 365 520 365 ${nodes[1].x-78} ${y}S850 610 ${nodes[2].x-78} ${y}S1180 365 ${nodes[3].x-78} ${y}S1510 610 ${nodes[4].x-78} ${y}`} fill="none" stroke="#94aba4" strokeWidth="8" strokeDasharray="12 12"/><path d={`M${nodes[0].x+78} ${y}C470 365 520 365 ${nodes[1].x-78} ${y}S850 610 ${nodes[2].x-78} ${y}S1180 365 ${nodes[3].x-78} ${y}S1510 610 ${nodes[4].x-78} ${y}`} fill="none" stroke="#d38358" strokeWidth="5" strokeDasharray={`${progress*1600} 1600`}/>{nodes.map((n,i)=><g key={n.label} transform={`translate(${n.x} ${y})`}><circle r="68" fill={progress>(i+.25)/5?'#d9a969':'#d9e3dd'} stroke="#304750" strokeWidth="5"/><text textAnchor="middle" y="7" fill="#27424a" fontSize={i===2?15:17} fontFamily="Arial,sans-serif" fontWeight="700">{['EVAPORATE','CONDENSE','PRECIPITATE','RUN OFF','COLLECT'][i]}</text><text textAnchor="middle" y="116" fill="#344951" fontSize="18" fontFamily="Arial,sans-serif">{['heat lifts vapour','clouds form','rain or snow','water travels','streams gather'][i]}</text></g>)}<path d="M180 735h1560" stroke="#b2c2ba" strokeWidth="2"/><text x="184" y="795" fill="#455f65" fontSize="24" fontFamily="Georgia,serif">Remember</text><text x="184" y="849" fill="#273d44" fontSize="28" fontFamily="Georgia,serif">Water changes state and location; the cycle has no single beginning.</text><g transform="translate(1614 918)" opacity=".8"><path d="M0 0q54-35 100 0M18 22q35-24 68 0" fill="none" stroke="#6d9997" strokeWidth="5"/><circle cx="48" cy="-24" r="18" fill="#e1b775"/></g></svg><FrameLabel text={`A05 / T07 · EDUCATIONAL VISUALIZATION / ${label}`}/><Grain/></AbsoluteFill>}
function T07(){return <WaterDiagram/>}

function T08(){const f=useCurrentFrame();const shot=Math.floor(f/72);const local=f%72;const mode=shot===0?{night:true,rain:.55,light:.25}:shot===1?{night:true,rain:.12,light:.62}:{night:false,rain:0,light:.8};const openingFade=local<14?mix(.34,0,fade(local,0,14)):0;return <AbsoluteFill style={{background:'#1e2a30',overflow:'hidden'}}><Cafe {...mode}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/>{shot===0?<Character x={mix(370,650,fade(local,0,70))} y={930} scale={.9} role="naya" walk={local<54?.45:0} wet={.8}/>:shot===1?<><Character x={660} y={930} scale={.9} role="naya" emotion="sad" wet={.3}/><Cup x={1080} y={635} scale={.9}/></>:<><Character x={720} y={930} scale={.9} role="naya" emotion="warm"/><Character x={1300} y={930} scale={.9} role="ari" emotion="warm"/><Cup x={992} y={645} scale={.9}/></>}<rect width={W} height={H} fill="#171e22" opacity={openingFade}/></svg><FrameLabel text={`A05 / T08 · EDITING + CONTINUITY / SHOT ${String(shot+1).padStart(2,'0')}`}/><Title eyebrow="SHOT 08 / THREE CAUSES, ONE CONTINUITY" title="CUT ON THE GESTURE" sub="Wet coat, cup ownership, window light and eyeline survive each motivated cut."/><Grain/></AbsoluteFill>}

function T09(){const f=useCurrentFrame();const {fps}=useVideoConfig();const cues=[{frame:24,label:'RAIN',x:260},{frame:66,label:'STEPS',x:610},{frame:112,label:'CUP',x:970},{frame:161,label:'CHIME',x:1330}];const cue=cues.reduce((best,c)=>Math.abs(c.frame-f)<Math.abs(best.frame-f)?c:best,cues[0]);return <AbsoluteFill style={{background:'#24343c',overflow:'hidden'}}><Cafe night rain={.55} light={.55}/><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}><Definitions/><Character x={mix(420,800,fade(f,8,178))} y={930} scale={.85} role="naya" walk={.48} emotion={f>140?'warm':'quiet'} wet={.5}/><Cup x={1080} y={650} scale={.85}/><rect x="180" y="817" width="1560" height="142" rx="18" fill="#18282f" opacity=".94" stroke="#a5b5ad" strokeWidth="2"/>{cues.map((c)=><g key={c.label}><line x1={c.x} x2={c.x} y1="846" y2="929" stroke={Math.abs(c.frame-f)<4?'#e5b56f':'#61777b'} strokeWidth={Math.abs(c.frame-f)<4?5:3}/><text x={c.x-18} y="946" fill="#d9cba9" fontSize="17" fontFamily="Arial,sans-serif">{c.label}</text><circle cx={c.x} cy="875" r="7" fill={Math.abs(c.frame-f)<4?'#f4c77f':'#91a9a6'}/></g>)}<path d="M180 875h1560" stroke="#70878a" strokeWidth="2"/><circle cx={cue.x} cy="875" r="14" fill="none" stroke="#f4c77f" strokeWidth="3"/><text x="180" y="800" fill="#f4e7ce" fontSize="20" fontFamily="Arial,sans-serif" letterSpacing="3">FRAME {f} / {fps} FPS / WORLD EVENT MAP</text></svg><Audio src={staticFile('audio/rain.wav')} volume={.3}/><Audio src={staticFile('audio/steps.wav')} startFrom={0} volume={f>30?.42:0}/><Sequence from={112} durationInFrames={2}><Audio src={staticFile('audio/cup.wav')} volume={.7}/></Sequence><FrameLabel text="A05 / T09 · AUDIO LOCK + FOLEY"/><Title eyebrow="SHOT 09 / SOUND FOLLOWS CONTACT" title="THE CUP LANDS ON THE BEAT" sub="Footsteps, rain bed, porcelain contact and warm chime are aligned to world events."/><Grain/></AbsoluteFill>}

function T10(){
  const f=useCurrentFrame();
  const section=f<240?0:f<480?1:f<720?2:f<960?3:4;
  const local=f-section*240;
  const easing=fade(local,28,208);
  const rain=section===0?.82:section===1?.56:section===2?mix(.56,.18,fade(local,120,225)):section===3?mix(.18,0,fade(local,60,220)):0;
  const dawn=fade(f,800,1080);
  const lamp=section<2?.2:section<4?.56:.7;
  const nayaX=section===0?mix(180,1140,easing):section===1?660:section===2?mix(660,745,fade(local,40,175)):section===3?745:730;
  const ariX=section<2?1500:section===2?mix(1470,1120,fade(local,12,210)):section>=3?1115:1500;
  const approach=section===2?fade(local,55,140):section===3?1:0;
  const offer=section===2?fade(local,92,174):section>2?1:0;
  const boatReveal=section===3?fade(local,55,160):section===4?1:0;
  const cupX=section<2?1110:section===2?mix(1110,820,offer):section===3?820:855;
  const wet=section===0?1:section===1?mix(1,.68,fade(local,24,220)):section===2?.55:section===3?.28:0;
  const room=section===0;
  const renderScene=<>
    {room?<Cafe night={true} rain={rain} light={.22} street/>:<Cafe night={section<4} rain={rain} light={lamp}/>}
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{position:'absolute',inset:0}}>
      <Definitions/>
      {!room&&<><LightPool x={1010} opacity={lamp}/><path d="M260 700q540-44 1110-6l74 78H200z" fill="url(#wood)" stroke={ink} strokeWidth="12"/><path d="M325 766h1010l-34 244H378z" fill="#503b32" stroke={ink} strokeWidth="10"/><path d="M476 1012q205-42 436 3" fill="none" stroke="#10191e" strokeWidth="20" opacity=".34"/></>}
      {room&&<><path d="M1110 282h510v52h-510z" fill="#302c2a"/><path d="M1176 334h366v426h-366z" fill="#433832" stroke="#dfbd8b" strokeWidth="16"/><path d="M1196 354h326v386h-326z" fill="url(#windowNight)"/><path d="M1358 354v386m-162-180h326" stroke="#d4b47e" strokeWidth="11"/><path d="M1487 571v62" stroke="#edc98b" strokeWidth="8" strokeLinecap="round"/><path d="M1144 320q178-118 412 0" fill="#59483d" stroke="#352f2b" strokeWidth="12"/><path d="M1172 322h365" stroke="#d7b27d" strokeWidth="6"/><text x="1285" y="305" fill="#f1d6a6" fontSize="25" fontFamily="Georgia,serif" letterSpacing="6">KEDAI PAGI</text><ellipse cx="1354" cy="836" rx="250" ry="70" fill="url(#lamp)" opacity={.1+easing*.35} filter="url(#blur18)"/><path d="M1070 780h570" stroke="#26383d" strokeWidth="15"/><path d="M1090 792q180-42 390 2" stroke="#b7d0c9" strokeWidth="22" opacity=".24"/></>}
      {!room&&section===1&&<Sketchbook x={nayaX-105} y={680} open={fade(local,50,95)}/>}
      {!room&&section>=2&&section<4&&<Sketchbook x={nayaX-105} y={680} open={section===2?.72:boatReveal*(1-boatReveal*.65)}/>}
      {section>=2&&<PaperBoat x={section===2?1135:section===3?mix(1135,1220,boatReveal):1220} y={section>=3?650:670} scale={.68+boatReveal*.12} drift={section>=3?Math.sin(f/30)*6:0}/>}
      <Character x={nayaX} y={room?978:930} scale={room?1.02:.9} role="naya" walk={room?(1-fade(local,188,228))*.42:section===1?0:section===2?fade(local,0,54)*.08:section===4?.05:0} lean={section===0?-2:section===1?-3:section===2?1:0} reach={section===2?offer:section===3?.36:section===4?.12:0} handTravel={section>=2&&section<4?offer*.3:0} handLift={section===2?offer*.08:0} headTurn={section===2?approach*-7:section>=3?3:0} gaze={section===2?approach*8:section>=3?4:0} emotion={section===0?'sad':section===1?'sad':section===2?offer>.75?'warm':'focused':'warm'} wet={wet}/>
      {section>=2&&<Character x={ariX} y={930} scale={.9} role="ari" walk={section===2?(1-fade(local,170,225))*.26:0} reach={section===2?offer*.8:section===3?.4:.18} headTurn={section===2?-approach*5:-3} gaze={section===2?-approach*6:-4} emotion={section===2&&offer<.5?'quiet':'warm'}/>}
      {section>=2&&<><ellipse cx={cupX+39} cy="728" rx="60" ry="12" fill="#17242a" opacity=".26"/><Cup x={cupX} y={section===2?mix(635,624,offer):620} scale={.85} liquid={.55}/></>}
      {section===4&&<g opacity={dawn}><path d="M1220 645q180-135 420-28" fill="none" stroke="#f2d198" strokeWidth="8"/><path d="M1190 674q200-118 475-10" fill="none" stroke="#f3ddb0" strokeWidth="4"/><circle cx="1550" cy="420" r="65" fill="#f1cd8b" opacity=".8"/></g>}
      {section===3&&<text x="1380" y="300" fill="#f3dfba" fontSize="20" fontFamily="Georgia,serif" letterSpacing="4" opacity={boatReveal}>THE RAIN HAS EASED</text>}
    </svg>
  </>;
  return <AbsoluteFill style={{background:'#24353b',overflow:'hidden'}}>
    {room?<div style={{position:'absolute',inset:0,transform:`translateX(${mix(40,-120,easing)}px) scale(${mix(1,1.08,easing)})`,transformOrigin:'50% 50%'}}>{renderScene}</div>:renderScene}
    <Audio src={staticFile('audio/rain.wav')} volume={rain*.35}/>
    <Audio src={staticFile('audio/steps.wav')} startFrom={0} volume={section===0?.4:0}/>
    <Sequence from={637} durationInFrames={2}><Audio src={staticFile('audio/cup.wav')} volume={.7}/></Sequence>
    <Sequence from={790} durationInFrames={410}><Audio src={staticFile('audio/piano.wav')} volume={.11}/></Sequence>
    <FrameLabel text={`A05 / T10 · ORIGINAL SHORT / ${section+1} OF 5`}/>
    <Title top={100} eyebrow="BEFORE THE RAIN LIFTS" title={section<2?'ONE EMPTY CHAIR':section===2?'A CUP, OFFERED':'A LIGHT, SHARED'} sub={section<2?'Naya reaches the cafe soaked, protecting a sketchbook from the storm.':section===2?'Ari notices the ruined page and offers a warm cup.':'Together they fold a small boat and watch the rain pass.'}/>
    <div style={{position:'absolute',inset:0,background:'#eecb94',opacity:dawn*.08,pointerEvents:'none'}}/><Grain/>
  </AbsoluteFill>;
}

export const ProductionCompositions=()=> <>
  <Composition id="T01" component={T01} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T02" component={T02} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T03" component={T03} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T04" component={T04} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T05" component={T05} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T06" component={T06} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T07" component={T07} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T08" component={T08} width={W} height={H} fps={24} durationInFrames={216}/>
  <Composition id="T09" component={T09} width={W} height={H} fps={24} durationInFrames={192}/>
  <Composition id="T10" component={T10} width={W} height={H} fps={24} durationInFrames={1200}/>
</>;
