import { AbsoluteFill, Composition, Easing, useCurrentFrame, useVideoConfig } from "remotion";

const W = 1920;
const H = 1080;
const ink = "#172831";

type SceneId = "T01" | "T02" | "T03" | "T04" | "T05" | "T06" | "T07" | "T08" | "T09" | "T10";
const titles: Record<SceneId, string> = {
  T01: "THE LAST LIGHT", T02: "SOME THINGS WAIT", T03: "A CUP BETWEEN US",
  T04: "RAIN KEEPS THE SCORE", T05: "ROOM / STREET / ROOM", T06: "WHAT THE RAIN LEFT",
  T07: "SOUND OF A SMALL DECISION", T08: "THE GLASS IS WHOLE", T09: "A CHANGE OF WEATHER",
  T10: "BEFORE THE KETTLE SINGS",
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (x: number) => Easing.bezier(0.22, 0.72, 0.18, 1)(clamp(x));
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;

function Grain({ opacity = 0.12 }: { opacity?: number }) {
  return <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none", mixBlendMode: "multiply" }}>
    <defs><pattern id="paper-grain" width="47" height="47" patternUnits="userSpaceOnUse"><circle cx="4" cy="8" r="1.15" fill="#574638"/><circle cx="31" cy="17" r=".75" fill="#574638"/><circle cx="21" cy="39" r=".9" fill="#574638"/><path d="M8 27l7-.4M37 4l4 1" stroke="#574638" strokeWidth=".6"/></pattern></defs>
    <rect width={W} height={H} fill="url(#paper-grain)" />
  </svg>;
}

function Window({ rain = 0, night = false }: { rain?: number; night?: boolean }) {
  return <g>
    <rect x="1020" y="92" width="735" height="492" rx="4" fill="#283d46" stroke="#9d8363" strokeWidth="16" />
    <rect x="1041" y="112" width="693" height="450" fill={night ? "#31444f" : "#b3b9aa"} />
    <path d="M1041 352 Q1240 290 1412 348T1734 333V562H1041Z" fill="#50666a" />
    <path d="M1041 432 Q1230 410 1404 442T1734 416V562H1041Z" fill="#283f48" />
    <path d="M1378 112V562M1041 348H1734" stroke="#9d8363" strokeWidth="12" />
    <path d="M1080 517h130l-15-67h-88zM1522 484l45-103 68 21 46 82z" fill="#23343a" opacity=".78" />
    {night && <><circle cx="1643" cy="178" r="42" fill="#e9c890" opacity=".83"/><path d="M1040 518q88-48 185-10t142 0 165 6 202-34" fill="none" stroke="#dca96a" strokeWidth="6" opacity=".4"/></>}
    {rain > 0 && Array.from({ length: 28 }, (_, i) => {
      const x = 1060 + ((i * 137 + 31) % 660);
      const y = 132 + ((i * 83 + 9) % 385);
      return <path key={i} d={`M${x} ${y}l-15 44`} stroke="#d7e0d6" strokeWidth="2" opacity={rain * (.28 + (i % 4) * .08)} />;
    })}
  </g>;
}

function Person({ x, y, scale = 1, arm = 0, coat = "#536d6b", face = "#c88b69", expression = 0 }: { x: number; y: number; scale?: number; arm?: number; coat?: string; face?: string; expression?: number }) {
  const handX = 180 + arm * 110;
  const handY = 307 - arm * 38;
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={ink} strokeLinecap="round" strokeLinejoin="round">
    {/* back leg and shoe */}
    <path d="M143 424 Q132 518 122 603L104 760Q101 786 121 789L167 788Q184 783 174 765L166 600 205 480Z" fill="#41515b" strokeWidth="8"/>
    <path d="M108 774q-44 8-54 24-3 9 5 12h117q13-5 4-17l-26-20z" fill="#251f20" strokeWidth="7"/>
    {/* front leg */}
    <path d="M211 430Q244 523 231 600L245 766Q246 787 263 790L303 787Q314 782 302 762L292 589Q307 493 271 430Z" fill="#344750" strokeWidth="8"/>
    <path d="M256 773q-28 11-29 25 0 11 13 12h115q13-7 2-17l-51-21z" fill="#272223" strokeWidth="7"/>
    {/* coat torso with shaped hem and collar */}
    <path d="M156 184Q128 188 112 224L85 394Q122 425 193 418Q271 423 306 392L279 230Q268 192 237 183L216 171 177 172Z" fill={coat} strokeWidth="9"/>
    <path d="M171 178l23 34 29-37 18 17-11 50-39-18-38 22-18-37z" fill="#dfc49a" strokeWidth="6"/>
    <path d="M194 215l-2 197M116 346l79 14 99-19" fill="none" stroke="#d2b48c" strokeWidth="4" opacity=".6"/>
    {/* far arm */}
    <path d={`M270 220Q305 245 ${handX+6} ${handY-62}L${handX+6} ${handY-3}`} fill="none" stroke={coat} strokeWidth="34"/>
    <path d={`M270 220Q305 245 ${handX+6} ${handY-62}L${handX+6} ${handY-3}`} fill="none" strokeWidth="8"/>
    <path d={`M${handX-5} ${handY}q-13 7-13 20 1 13 14 17l17-11 4-18-10-11z`} fill={face} strokeWidth="6"/>
    {/* neck and head */}
    <path d="M169 144h57v54q-25 25-58-1z" fill={face} strokeWidth="7"/>
    <path d="M141 73q10-68 74-65 67 3 70 71l-8 66q-15 51-61 55-47-4-67-46z" fill={face} strokeWidth="9"/>
    {/* hair cap and lock */}
    <path d="M136 89Q121 25 175 8q54-25 97 8 32 25 19 74-17-22-39-23-23-1-40-17-20 27-76 39z" fill="#272a2b" strokeWidth="8"/>
    <path d="M152 72q-13 30-3 61M258 53q19 17 16 45" fill="none" stroke="#726252" strokeWidth="6"/>
    {/* visible eye / brow / mouth */}
    <path d="M220 98q21-10 37-1" fill="none" stroke="#392d2a" strokeWidth="6"/>
    <ellipse cx="241" cy="112" rx="5" ry="7" fill="#282522" stroke="none"/>
    <path d={`M224 151q${17 + expression * 3} ${expression < .3 ? 3 : -6} 37 ${expression < .3 ? 1 : -6}`} fill="none" stroke="#75473f" strokeWidth="5"/>
    <path d="M184 96q17-5 28 0" fill="none" stroke="#412c28" strokeWidth="5"/>
    <path d="M174 101q-10 17 2 22" fill="none" stroke="#9c624e" strokeWidth="3"/>
  </g>;
}

function Kettle({ x, y, tilt = 0, steam = 0 }: { x: number; y: number; tilt?: number; steam?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${tilt} 62 55)`} stroke={ink} strokeLinejoin="round">
    <path d="M33 37q0-17 27-18 36-2 43 24l-4 49q-9 16-45 14-29-2-31-19z" fill="#b5a27f" strokeWidth="7"/>
    <path d="M104 49l34-11-18 35-18 1M39 43q-22 2-23 24 2 18 25 20M46 19l19-11 22 8" fill="none" strokeWidth="7"/>
    <path d="M68 44q-4 17 0 43" fill="none" stroke="#eee0c5" strokeWidth="4" opacity=".65"/>
    {steam > 0 && <g fill="none" stroke="#fff2d9" strokeWidth="5" opacity={steam * .7}><path d="M54 3q-15-16 0-29t0-29"/><path d="M79 4q-12-17 1-31t2-27"/></g>}
  </g>;
}

function Backdrop({ mode, rain = 0 }: { mode: SceneId; rain?: number }) {
  const interior = mode !== "T04";
  const night = ["T01", "T04", "T05", "T10"].includes(mode);
  return <>
    <rect width={W} height={H} fill={night ? "#24343a" : "#b9aa8b"} />
    <path d="M0 0H1920V730H0Z" fill={interior ? "#d7c6a4" : "#42565b"} />
    <path d="M0 713H1920V1080H0Z" fill={interior ? "#453c37" : "#27383c"} />
    <path d="M0 742Q360 726 695 748T1320 739 1920 753" fill="none" stroke="#c49b6c" strokeWidth="10" opacity=".55" />
    {interior && <><rect x="0" y="0" width="79" height="742" fill="#5b493e"/><rect x="828" y="0" width="38" height="716" fill="#77614b"/><path d="M84 0h38v716H84z" fill="#b99467" opacity=".44"/><Window rain={rain} night={night}/></>}
    {!interior && <><path d="M0 610h1920v80H0z" fill="#44565a"/><path d="M0 790h1920v3H0z" fill="#d4ae75" opacity=".7"/>{Array.from({ length: 16 }, (_, i) => <g key={i} opacity=".7"><path d={`M${i*141-40} 0v${420+(i%4)*39}`} stroke="#819095" strokeWidth="3"/><path d={`M${i*141-20} 430h80l-16 165h-50z`} fill="#607679"/></g>)}</>}
    {interior && <><path d="M480 724V462q0-28 29-28h246q28 0 28 28v262" fill="#493d35"/><path d="M511 716V469h238v247" fill="#36494d"/><path d="M500 727h285" stroke="#deb27b" strokeWidth="9"/></>}
    <rect width={W} height={H} fill="url(#vignette)" opacity=".43"/>
  </>;
}

function Scene({ id }: { id: SceneId }) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / Math.max(1, durationInFrames - 1);
  const rain = id === "T04" || id === "T06" || id === "T09" ? .72 : id === "T10" ? .16 + .48 * t : .12;
  const move = ease((t - .08) / .78);
  const bodyX = id === "T04" ? lerp(1350, 830, move) : id === "T10" ? lerp(730, 640, move) : id === "T05" ? lerp(670, 820, move) : 640;
  const reaching = id === "T03" || id === "T10" || id === "T09";
  return <AbsoluteFill style={{ backgroundColor: "#26373c", overflow: "hidden" }}>
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
      <defs><radialGradient id="vignette"><stop offset="44%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#11191c" stopOpacity=".54"/></radialGradient><linearGradient id="table" x2="0" y2="1"><stop stopColor="#886746"/><stop offset="1" stopColor="#493931"/></linearGradient><filter id="soft"><feGaussianBlur stdDeviation="16"/></filter></defs>
      <Backdrop mode={id} rain={rain}/>
      {/* motivated practical pool and warm island of light */}
      <ellipse cx={id === "T04" ? 510 : 1080} cy="712" rx="310" ry="155" fill="#e2ad65" opacity={id === "T04" ? .08 : .17} filter="url(#soft)" />
      {id === "T04" && <g opacity=".72">{Array.from({ length: 45 }, (_, i) => { const x = (i * 89 + f * (2 + i % 3)) % W; const y = (i * 47 + f * (5 + i % 4)) % 750; return <path key={i} d={`M${x} ${y}l-11 31`} stroke="#c9d5cf" strokeWidth="2" opacity=".55"/>; })}</g>}
      {/* table, near plane and ceramic */}
      <path d="M357 657Q822 619 1392 650L1448 731H304Z" fill="url(#table)" stroke="#272b2a" strokeWidth="12"/>
      <path d="M350 724h1070l-45 260H400z" fill="#57443a" stroke="#282522" strokeWidth="10"/>
      <path d="M770 677q0-43 43-44h74q43 2 43 44v10H770z" fill="#d8cbb0" stroke="#27343a" strokeWidth="7"/>
      <path d="M783 669q75 22 151 0" fill="none" stroke="#8c6b4c" strokeWidth="5"/>
      <path d="M864 673v58q32 26 66 0v-58" fill="#a6b9b5" fillOpacity=".38" stroke="#d9ded0" strokeWidth="6"/>
      <ellipse cx="897" cy="674" rx="33" ry="8" fill="#caa16c" opacity=".72"/>
      <path d="M931 685q46-14 44 18-5 27-42 16" fill="none" stroke="#d8ded5" strokeWidth="6"/>
      {id === "T10" && <Kettle x={1100} y={586} tilt={-3 * t} steam={ease((t - .22) / .2)} />}
      {/* second person is a quiet listening presence */}
      <Person x={1220} y={226} scale={.9} coat="#6c6251" face="#aa765b" expression={.2}/>
      <Person x={bodyX} y={228} scale={.9} arm={reaching ? ease((t - .18) / .33) : 0} coat={id === "T10" ? "#596d70" : "#526a68"} expression={ease((t - .46) / .26)}/>
      {/* foreground hands and cup transfer cues */}
      {id === "T03" && <g><path d={`M${690 + move*170} 512q64-48 106 8l-17 38q-47 18-91-7z`} fill="#c48768" stroke={ink} strokeWidth="7"/><path d={`M${846 + move * 85} 519q38-14 62 13`} stroke="#d4a07a" strokeWidth="13" strokeLinecap="round"/><path d="M944 680q-13 16-5 37m20-40q-10 22 0 40" fill="none" stroke="#dce8e1" strokeWidth="4" opacity={ease((t-.55)/.15)}/></g>}
      {id === "T07" && <g opacity={ease((t-.18)/.12)}><path d="M330 250h420" stroke="#d7be91" strokeWidth="3"/><text x="330" y="224" fill="#f1dfbd" fontFamily="Georgia,serif" fontSize="24" letterSpacing="7">ROOM TONE · 06:14</text><text x="330" y="291" fill="#e6b36a" fontFamily="Georgia,serif" fontSize="44" letterSpacing="3">the kettle has not sung</text></g>}
      {id === "T08" && <g><path d="M1094 643l27 27-21 16 29 25" fill="none" stroke="#7f3c35" strokeWidth="7"/><text x="1060" y="628" fill="#efc997" fontFamily="Georgia,serif" fontSize="18">SEEDED DEFECT</text><text x="760" y="628" fill="#d9ddca" fontFamily="Georgia,serif" fontSize="18">CLEAN CONTROL</text></g>}
      {id === "T09" && <g><path d="M1520 160h180" stroke="#e6c491" strokeWidth="2"/><text x="1520" y="143" fill="#f3d9aa" fontFamily="Georgia,serif" fontSize="18" letterSpacing="4">CAMERA REVISED · WORLD CONTACT HELD</text></g>}
      {/* thin foreground occluder, frame-right */}
      <path d="M1810 0h110v1080h-110z" fill="#392e29" opacity=".88"/>
    </svg>
    <div style={{ position: "absolute", left: 82, top: 70, color: "#efd8b2", font: "600 17px/1.2 Georgia,serif", letterSpacing: 5, opacity: .78 }}>{id} / 24 FPS / WORLD TIME 06:14:08</div>
    <div style={{ position: "absolute", left: 82, bottom: 82, right: 82, display: "flex", justifyContent: "space-between", alignItems: "end", color: "#f1e2c7" }}>
      <div><div style={{ font: "italic 24px Georgia,serif", opacity: .72, marginBottom: 12 }}>An original code-drawn study</div><div style={{ font: "500 50px Georgia,serif", letterSpacing: 4 }}>{titles[id]}</div></div>
      <div style={{ width: 220, height: 2, background: "#dcae68", opacity: .8 }}/>
    </div>
    <Grain opacity={.11}/>
  </AbsoluteFill>;
}

export const BenchmarkComposition = ({ id }: { id: SceneId }) => <Scene id={id}/>;

const T01 = () => <Scene id="T01"/>;
const T02 = () => <Scene id="T02"/>;
const T03 = () => <Scene id="T03"/>;
const T04 = () => <Scene id="T04"/>;
const T05 = () => <Scene id="T05"/>;
const T06 = () => <Scene id="T06"/>;
const T07 = () => <Scene id="T07"/>;
const T08 = () => <Scene id="T08"/>;
const T09 = () => <Scene id="T09"/>;
const T10 = () => <Scene id="T10"/>;

export const RegisteredCompositions = () => <>
  <Composition id="T01" component={T01} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T02" component={T02} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T03" component={T03} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T04" component={T04} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T05" component={T05} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T06" component={T06} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T07" component={T07} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T08" component={T08} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T09" component={T09} durationInFrames={96} fps={24} width={W} height={H}/>
  <Composition id="T10-HeldOut" component={T10} durationInFrames={720} fps={24} width={W} height={H}/>
</>;
