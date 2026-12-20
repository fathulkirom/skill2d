import {AbsoluteFill, Composition, Easing, interpolate, useCurrentFrame} from 'remotion';

const ink = '#202b31';
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const appear = (f: number, a: number, b: number) => Easing.bezier(.2, .7, .18, 1)(clamp((f - a) / (b - a)));

type Look = 'drawn' | 'graphic' | 'anime' | 'cinematic';
type View = 'front' | 'threequarter' | 'profile';

function NayaBookbinder({view, pose, face}: {view: View; pose: number; face: number}) {
  const frame = useCurrentFrame();
  const profile = view === 'profile';
  const threeQuarter = view === 'threequarter';
  const reach = pose === 1;
  const blink = frame % 109 < 4 ? .25 : 1;
  const skin = '#b77d62';
  return <g transform={`translate(0 ${Math.sin(frame/22)*.55})`} stroke="#283238" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="0" cy="630" rx="106" ry="15" fill="#121d21" opacity=".22" stroke="none"/>
    {/* Weight-bearing legs: one hip mass, offset knees, shaped calves and grounded worn shoes. */}
    <path d="M-39 360Q-72 385-69 441L-58 506Q-54 526-43 542L-49 600Q-33 619-8 607L1 522 10 448 22 519 31 605Q56 619 75 604L67 536Q77 511 71 475L63 399Q36 376 9 360Z" fill="#384b4b" strokeWidth="7"/>
    <path d="M-54 516Q-30 533-3 522M22 520Q43 529 68 515" fill="none" stroke="#73827b" strokeWidth="4" opacity=".8"/>
    <path d="M-49 594Q-33 605-9 598L-6 615Q-22 629-73 625Q-86 619-78 610ZM31 596Q52 607 73 596L91 614Q96 625 43 625L29 617Z" fill="#393531" strokeWidth="5"/>
    <path d="M-73 615q28 4 57-1m63 1q16 4 34-1" stroke="#c3a77a" strokeWidth="3"/>
    {/* Long rain coat has a split, weighted hem and asymmetric lapels. */}
    <path d="M-57 190Q-85 211-87 278L-78 360Q-71 407-82 458L-65 481Q-27 498 0 473 30 500 76 477L82 447Q66 391 78 344L80 278Q76 215 48 192L22 181-24 184Z" fill="#526860" strokeWidth="8"/>
    <path d="M-57 204Q-46 232-39 277L-27 452Q-48 467-70 452L-72 370-78 283Q-77 233-57 204Z" fill="#64796f" stroke="none"/>
    <path d="M20 188Q43 211 53 256L67 385 76 452Q53 468 28 452L16 311-7 243Z" fill="#344d4b" stroke="none"/>
    <path d="M-37 185Q-22 219-4 253L-16 298-44 270-57 204ZM20 183Q2 222-3 251L19 285 44 249 47 199Z" fill="#ded0b1" strokeWidth="5"/>
    <path d="M-42 275Q-12 300 20 273L27 451Q4 466-26 452Z" fill="#a67551" strokeWidth="5"/>
    <path d="M-31 296Q-8 312 17 294M-25 432Q1 444 23 432" fill="none" stroke="#e0c49a" strokeWidth="3"/>
    <path d="M-21 335Q-7 342 10 335L12 380Q-5 389-23 380Z" fill="#765139" strokeWidth="3"/>
    <path d="M-8 335v-26m13 28 4-30" stroke="#e3c98f" strokeWidth="3"/>
    <path d="M-33 397Q-6 406 19 396" fill="none" stroke="#4b392e" strokeWidth="5"/>
    <path d="M-33 397l-12 12m64-13 13 12" stroke="#d5b47c" strokeWidth="4"/>
    {/* Shoulder strap and worn tool wallet connect the work prop to the body. */}
    <path d="M-58 205Q-33 235-35 320L-45 380" fill="none" stroke="#342c29" strokeWidth="11"/>
    <path d="M-56 346Q-41 335-28 346L-25 394Q-42 405-61 394Z" fill="#895f43" strokeWidth="4"/>
    <path d="M-49 357l13-3m-14 12 15-4" stroke="#d8bd91" strokeWidth="3"/>
    {/* Arm silhouette builds shoulder, elbow and forearm direction; pose changes shoulder counterbalance. */}
    <path d="M-56 211Q-77 218-91 248L-101 304Q-104 328-88 337L-75 323-72 277-55 252Z" fill="#536a60" strokeWidth="6"/>
    <path d={`M48 211Q75 220 87 247L${reach?104:96} ${reach?288:307}Q${reach?114:100} ${reach?315:336} ${reach?132:84} ${reach?316:335}Q${reach?150:70} ${reach?309:320} ${reach?145:68} ${reach?295:305}L65 267Z`} fill="#405850" strokeWidth="6"/>
    <path d="M-89 325q9-6 16 2l2 17q-10 9-20 1z" fill={skin} strokeWidth="3"/>
    <path d={`M${reach?131:75} ${reach?294:311}q12-8 19 1l2 20q-9 12-20 4z`} fill={skin} strokeWidth="3"/>
    <path d={`M${reach?142:83} ${reach?308:321}l8 10m-14-6 7 12m-12-9 5 11`} fill="none" stroke="#805645" strokeWidth="3"/>
    <path d="M-60 222l-10 38m132-28 9 37M-69 376l-7 49" stroke="#d2c3a2" strokeWidth="3" opacity=".66"/>
    {/* Neck and head. Stable landmarks retain identity while view-specific projection changes their spacing. */}
    <path d="M-20 151L-21 193Q-6 207 15 190L13 150Z" fill={skin} strokeWidth="5"/>
    <g transform={`translate(${profile ? -12 : threeQuarter ? -5 : 0} 0) scale(${profile ? 0.78 : threeQuarter ? 0.94 : 1} 1)`}>
      <path d="M-49 87Q-54 43-27 26 0 8 29 27 53 46 47 94L40 136Q27 164 4 168-24 163-41 140Z" fill={skin} strokeWidth="6"/>
      <path d={profile?'M22 91Q54 99 42 116L27 123L37 131':'M0 99Q-8 117-4 124L5 126'} fill="none" stroke="#805342" strokeWidth="4"/>
      {!profile&&<><path d="M-32 94q12-9 25 0M8 94q12-9 25 0" fill="none" stroke="#f0c5a5" strokeWidth="8"/><ellipse cx="-19" cy="97" rx="4" ry={5*blink} fill="#272727" stroke="none"/><ellipse cx="21" cy="97" rx="4" ry={5*blink} fill="#272727" stroke="none"/><path d="M-33 84q12-8 23-4m18-1q12-4 22 3" fill="none" stroke="#3b2b28" strokeWidth="4"/></>}
      {profile&&<path d="M19 93q13-8 22 0" fill="none" stroke="#302927" strokeWidth="4"/>}
      <path d={face===1?'M-14 141Q1 154 17 139':face===2?'M-13 146Q2 131 16 143':'M-11 142Q2 145 13 140'} fill="none" stroke="#72453d" strokeWidth="5"/>
      <path d="M-31 119q-8 8-14 4m58 0q9 4 14-3" fill="none" stroke="#d49878" strokeWidth="4" opacity=".7"/>
      {/* Distinctive ink-dark bob is shaped around the jaw; one loose lock breaks the silhouette. */}
      <path d="M-53 90Q-64 53-46 33L-56 23Q-26 2-4 18 18 1 40 23 60 43 53 77L44 93Q36 72 24 63 0 80-35 76L-38 125Q-53 115-53 90Z" fill="#292a29" strokeWidth="6"/>
      <path d="M-44 49Q-20 18 3 22M-39 61Q-13 30 14 30M29 31q18 16 15 35" fill="none" stroke="#5c5145" strokeWidth="3"/>
      <path d="M47 119Q61 141 42 157" fill="none" stroke="#292a29" strokeWidth="10"/>
      {/* Tucked bookbinder pencil is an identity cue that also follows the head turn. */}
      <g transform="translate(35 27) rotate(28)"><path d="M0 12 4-22q4-8 8 0l3 34Z" fill="#d2a95f" stroke="#382e27" strokeWidth="3"/><path d="M3 2h11" stroke="#8b5d3c" strokeWidth="3"/></g>
    </g>
    <path d="M-47 183Q-6 202 34 181" fill="none" stroke="#d8c8a7" strokeWidth="4"/>
  </g>;
}

function Figure({look, view, pose = 0, face = 0}: {look: Look; view: View; pose?: number; face?: number}) {
  const side = view === 'profile';
  const turn = view === 'threequarter' ? 1 : side ? 2 : 0;
  const palette = {
    drawn: {coat:'#596d65', shade:'#344c4c', skin:'#ad7158', hair:'#2b2c2b', accent:'#d8a56f'},
    graphic: {coat:'#385e62', shade:'#203e47', skin:'#bd795d', hair:'#292827', accent:'#e8be77'},
    anime: {coat:'#45566d', shade:'#293549', skin:'#e0a888', hair:'#272a39', accent:'#d8c181'},
    cinematic: {coat:'#66706a', shade:'#34443f', skin:'#ad755e', hair:'#292a29', accent:'#d8a36b'},
  }[look];
  const f = useCurrentFrame();
  const breath = Math.sin((f + (look === 'anime' ? 13 : 0)) / 21) * .7;
  const armLift = pose === 1 ? 42 : pose === 2 ? -22 : 0;
  const headYaw = turn === 2 ? -11 : turn === 1 ? -5 : 0;
  const eye = look === 'anime' ? 8 : look === 'graphic' ? 5 : 4;
  const rough = look === 'drawn';
  if (look === 'cinematic') return <NayaBookbinder view={view} pose={pose} face={face}/>;
  const legContour = look === 'anime'
    ? 'M-47 341Q-79 360-75 427L-54 536-44 602Q-13 614 1 604L-1 451Q12 412 24 602Q53 614 70 603L72 434Q73 366 38 341Z'
    : look === 'graphic'
      ? 'M-58 346Q-91 364-81 437L-51 516Q-38 531-21 514L-10 427Q7 407 20 433L36 521Q53 535 72 517L82 431Q79 363 42 344Z'
      : 'M-54 344Q-78 362-77 425L-58 520Q-51 563-42 604Q-15 615 0 603L-2 454Q17 444 26 457L31 604Q58 615 75 601L72 426Q70 367 40 344Z';
  const coatContour = look === 'drawn'
    ? 'M-64 196Q-91 224-80 294L-71 359Q-54 406-30 421L-46 377-34 319Q-15 299 6 320L21 415Q55 402 72 365L79 279Q76 216 47 193Q15 175-13 184Z'
    : look === 'graphic'
      ? 'M-68 205Q-84 222-82 285L-74 373Q-56 400-27 431L-18 318 3 306 24 430Q56 403 77 371L81 284Q80 223 49 199L23 184-21 185Z'
      : look === 'anime'
        ? 'M-59 194Q-83 220-78 285L-70 359Q-51 389-27 411L-21 300 4 272 27 300 33 412Q59 389 74 360L79 279Q77 220 47 192L23 181-24 181Z'
        : 'M-67 200Q-90 227-82 291L-76 375Q-64 402-43 420L-38 376-21 315 3 295 28 315 45 381 42 421Q67 399 77 368L81 280Q78 221 48 196L20 180-27 184Z';
  return <g transform={`translate(0 ${breath})`} stroke={ink} strokeLinejoin="round" strokeLinecap="round">
    {/* Silhouette is drafted as connected anatomical and garment contours, with different proportion systems per look. */}
    <ellipse cx="0" cy="630" rx="102" ry="14" fill="#18262a" opacity=".18" stroke="none"/>
    <path d={legContour} fill={palette.shade} strokeWidth={rough ? 5 : 7}/>
    <path d="M-62 584Q-54 594-42 602L-39 614Q-43 622-82 623Q-96 621-92 612L-70 588ZM34 599Q52 606 73 600L93 614Q96 623 55 624L27 620Z" fill="#403b38" strokeWidth="5"/>
    <path d={coatContour} fill={palette.coat} strokeWidth={rough ? 5 : 8}/>
    <path d="M-37 191Q-23 217-10 255L4 315 24 211 45 195Q28 179 4 177Q-18 177-37 191Z" fill="#d5c8ac" strokeWidth="4"/>
    <path d="M-8 239Q8 271 18 302L27 413Q7 429-11 415L-17 306Z" fill={palette.shade} strokeWidth="4"/>
    {/* Coat seams, lapel, pockets, and fabric folds describe volume and function. */}
    <path d="M-53 288Q-31 298-15 317M-62 347Q-30 359-8 351M30 311Q52 304 66 286M22 383Q42 369 61 375" fill="none" stroke={palette.accent} strokeWidth="3" opacity=".8"/>
    <path d="M-43 330Q-22 341-12 365L-29 370Q-48 357-51 343M35 340Q48 334 59 325L64 337Q55 355 36 362" fill="#283b40" strokeWidth="3"/>
    <path d="M-26 367Q-38 379-48 397M27 363Q42 377 51 394" fill="none" stroke="#d7c4a1" strokeWidth="2" opacity=".62"/>
    {/* Shoulder bag, one identifying asymmetry, follows the torso rather than floating on top. */}
    <path d="M-56 203Q-32 245-40 332" fill="none" stroke="#352c29" strokeWidth="9"/>
    <path d="M-71 318Q-58 308-42 319L-38 365Q-56 374-74 362Z" fill="#a16e4c" strokeWidth="4"/>
    <path d="M-67 332l19-2m-19 9 18-2" stroke="#dbc092" strokeWidth="2"/>
    {/* Articulated arms: organic tapered sleeves and hands, bent differently by action. */}
    <path d={`M-61 212Q-85 218-94 251L-102 ${315-armLift*.2}Q-102 ${340-armLift*.2} -88 ${344-armLift*.2}Q-74 ${346-armLift*.2} -72 ${327-armLift*.2}L-62 281`} fill={palette.coat} strokeWidth="6"/>
    <path d={`M52 211Q78 221 88 253L${94+armLift*.35} ${300-armLift}Q${97+armLift*.35} ${327-armLift} ${83+armLift*.35} ${332-armLift}Q${68+armLift*.35} ${334-armLift} ${66+armLift*.35} ${314-armLift}L67 278`} fill={palette.coat} strokeWidth="6"/>
    <path d={`M-88 ${335-armLift*.2}q10-8 19 1l3 20q-13 10-23 0zM${82+armLift*.35} ${323-armLift}q10-8 18 0l4 17q-11 12-23 4z`} fill={palette.skin} strokeWidth="3"/>
    <path d="M-88 347l8 7m83-24q12 1 18-8m-12 14q11 0 16-8" fill="none" stroke="#734d43" strokeWidth="2"/>
    {/* Neck and skull/jaw are view-aware; hair mass has designed clumps rather than random strands. */}
    <path d="M-20 158L-22 191Q-7 207 14 193L12 155Z" fill={palette.skin} strokeWidth="5"/>
    <g transform={`translate(${headYaw} 0) scale(${side ? .86 : 1} 1)`}>
      <path d={look === 'anime' ? 'M-47 89Q-53 33-11 21 29 6 51 47L48 112Q42 158 9 170-24 167-39 138Z' : 'M-48 87Q-52 45-26 28 2 12 31 31 55 46 48 96L40 137Q29 162 4 167-24 164-39 140Z'} fill={palette.skin} strokeWidth={5}/>
      {side && <path d="M30 95Q57 101 38 119L27 121" fill={palette.skin} strokeWidth="4"/>}
      <path d={look === 'anime'
        ? 'M-53 91Q-73 61-55 42L-72 23-42 29Q-42-2-15 15L2-7 14 16Q44 6 52 38L69 45 54 67 47 89Q32 62 16 54 1 80-31 78L-35 120Q-50 112-53 91Z'
        : look === 'graphic'
          ? 'M-52 86Q-68 53-45 31L-57 15Q-20 10-2 25 31 5 51 38L61 66 47 86Q30 59 9 52-12 79-39 76L-42 122Q-54 109-52 86Z'
          : 'M-51 86Q-61 48-36 24-9 2 19 17 51 20 58 58L48 84Q30 59 10 52-7 78-34 78L-38 118Q-49 109-51 86Z'} fill={palette.hair} strokeWidth="5"/>
      {look === 'drawn' && <path d="M-41 47Q-26 19-7 22M-34 60Q-12 32 8 31M26 37q17 17 14 35" fill="none" stroke="#78604b" strokeWidth="2"/>}
      <path d={`M-30 91q${eye+3} ${face ? 4 : 0} ${eye*2+7} 0M10 91q${eye+3} ${face ? 4 : 0} ${eye*2+7} 0`} fill="none" stroke="#392e2a" strokeWidth="4"/>
      {!side && <><path d="M-32 97q12-9 25 0M8 97q12-9 25 0" fill="none" stroke="#f1c1a1" strokeWidth="7"/><ellipse cx={-19+(face?3:0)} cy="99" rx={look === 'anime'?5:3.6} ry={look === 'anime'?8:5} fill="#252929" stroke="none"/><ellipse cx="21" cy="99" rx={look === 'anime'?5:3.6} ry={look === 'anime'?8:5} fill="#252929" stroke="none"/><path d="M-31 89q12-8 22-4m18-1q12-5 21 3" fill="none" stroke="#3a302d" strokeWidth="3"/></>}
      <path d="M0 98Q-7 116-3 122L5 124" fill="none" stroke="#855745" strokeWidth="3"/><path d="M-5 122q5 3 11 0" fill="none" stroke="#70493f" strokeWidth="2"/>
      <path d={face === 1 ? 'M-13 140Q2 151 15 139' : face === 2 ? 'M-12 146Q2 132 15 143' : 'M-10 141Q1 144 12 140'} fill="none" stroke="#77453d" strokeWidth="4"/>
      <path d="M-32 119q-7 7-13 3m62 0q8 5 13-2" fill="none" stroke="#d49778" strokeWidth="3" opacity=".6"/><path d="M-27 132q-5 3-9 0m60 0q5 3 9 0" fill="none" stroke="#9a5e4d" strokeWidth="3" opacity=".45"/>
    </g>
    {look === 'graphic' && <path d="M-54 271Q-24 286 5 271M22 318q20-12 39-4" fill="none" stroke="#a9c3b1" strokeWidth="4" opacity=".7"/>}
    {look === 'anime' && <path d="M-44 215Q-31 226-23 246M42 215Q32 232 28 247" fill="none" stroke="#aebbd0" strokeWidth="4"/>}
  </g>;
}

const looks: {id: Look; title: string; note: string; color: string}[] = [
  {id:'drawn', title:'TRADITIONAL / DRAWN', note:'gesture-led contour · line variation · redraw for pose', color:'#dfd0ae'},
  {id:'graphic', title:'STYLIZED CARTOON', note:'asymmetric silhouette · bold value grouping', color:'#b9d5c2'},
  {id:'anime', title:'ANIME / GRAPHIC', note:'selective proportion stretch · designed hair masses', color:'#bdc8e4'},
  {id:'cinematic', title:'CINEMATIC 2D', note:'layered light · material cues · grounded proportions', color:'#dec8aa'},
];

function CharacterDesignAudit() {
  const frame = useCurrentFrame();
  const phase = frame < 50 ? 0 : frame < 106 ? 1 : frame < 164 ? 2 : frame < 218 ? 3 : 4;
  const emotion = phase === 3 ? (frame < 190 ? 1 : 2) : 0;
  const pitch = phase === 4 ? appear(frame, 218, 238) : 0;
  return <AbsoluteFill style={{background:'#18262b', color:'#f1e7d4', fontFamily:'Georgia,serif', overflow:'hidden'}}>
    <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 38%, #3a4c4a 0%, #26383a 42%, #142126 100%)'}}/>
    <div style={{position:'absolute',left:78,top:42,fontSize:14,letterSpacing:5,color:'#d9b77e'}}>SKILL2D / A05 / CHARACTER VISUAL DEVELOPMENT</div>
    <div style={{position:'absolute',left:78,top:80,fontSize:32}}>One story brief. Four visual grammars.</div>
    <div style={{position:'absolute',right:80,top:91,font:'15px Arial,sans-serif',letterSpacing:2,color:'#bdc9be'}}>NAYA · NIGHT-SHIFT BOOKBINDER · QUIET, OBSERVANT</div>
    {looks.map((look, i) => {
      const col = i % 2; const row = Math.floor(i / 2);
      const left = 75 + col * 900; const top = 155 + row * 440;
      const view = phase === 1 ? (i === 0 ? 'front' : i === 1 ? 'threequarter' : i === 2 ? 'profile' : 'threequarter') : phase === 2 ? 'threequarter' : phase === 4 ? (i % 2 ? 'profile' : 'front') : 'threequarter';
      const po = phase === 2 ? (i % 2 ? 1 : -1) : phase === 4 ? 1 : 0;
      return <div key={look.id} style={{position:'absolute',left,top,width:850,height:410,background:'linear-gradient(145deg,#354448ee,#202e33f2)',border:'1px solid #ad98764a',boxShadow:'0 20px 50px #08121655',opacity:appear(frame, i*7, 27+i*7),transform:`translateY(${(1-appear(frame,i*7,27+i*7))*18}px)`}}>
        <div style={{position:'absolute',left:24,top:20,font:'600 14px Arial,sans-serif',letterSpacing:2.1,color:look.color}}>{look.title}</div>
        <div style={{position:'absolute',left:24,top:46,font:'13px Arial,sans-serif',color:'#cad2c8'}}>{look.note}</div>
        <svg width="100%" height="100%" viewBox="0 0 850 410" style={{position:'absolute',inset:0}}>
          <path d="M30 370H820" stroke="#c4b18b" strokeOpacity=".28"/>
          <path d="M275 84V370M570 84V370" stroke="#c4b18b" strokeOpacity=".15" strokeDasharray="3 8"/>
          <g transform={`translate(150 78) scale(.48)`}><Figure look={look.id} view={view as View} pose={po} face={emotion}/></g>
          <g transform={`translate(414 82) scale(.37) rotate(${phase===2? -8:0} 0 260)`}><Figure look={look.id} view="profile" pose={phase===2?1:0} face={emotion}/></g>
          <g transform={`translate(676 88) scale(.78)`}><Figure look={look.id} view="threequarter" pose={phase===3?1:0} face={emotion}/></g>
          <text x="109" y="392" fill="#c3c2b4" fontSize="10" fontFamily="Arial" letterSpacing="2">{phase===1?'TURNAROUND TEST':phase===2?'ACTION SILHOUETTE':phase===3?'EXPRESSION / GESTURE':'IDENTITY CHECK'}</text>
        </svg>
      </div>;
    })}
    <div style={{position:'absolute',left:78,bottom:47,width:1740,display:'flex',justifyContent:'space-between',font:'13px Arial,sans-serif',letterSpacing:1.2,color:'#bec7be'}}>
      <span>{phase===0?'DESIGN ALTERNATIVES · SAME NARRATIVE ROLE':phase===1?'STATIC GATE · FRONT / THREE-QUARTER / PROFILE READ':phase===2?'POSE GATE · OFFER / REACH / COUNTERBALANCE':phase===3?'ACTING GATE · GUARDED → WARM → UNCERTAIN':'STYLE IS A STORY DECISION · NO UNIVERSAL DEFAULT'}</span>
      <span>CODE-AUTHORED STUDY · NO GENERATED ART · {Math.round(interpolate(pitch,[0,1],[0,100]))}%</span>
    </div>
  </AbsoluteFill>;
}

export const CharacterStudyComposition = () => <Composition id="D01-Character-Design-Audit" component={CharacterDesignAudit} width={1920} height={1080} fps={24} durationInFrames={264}/>;
