import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const FPS = 30;
const DURATION = 1800;

type Caption = {
  from: number;
  to: number;
  label: string;
  title: string;
  detail: string;
  beat: number;
};

const captions: Caption[] = [
  {from: 0, to: 124, label: 'ORBITAL HAZARD', title: "WATER DOESN'T FALL IN SPACE.", detail: 'It drifts. It clings. It can trap you.', beat: 0},
  {from: 124, to: 260, label: 'MISSION LOG 07', title: 'TWO ASTRONAUTS. ONE LEAK.', detail: 'Mara spots the floating drop first.', beat: 1},
  {from: 260, to: 403, label: 'ZERO GRAVITY', title: 'Water pulls into floating spheres.', detail: 'Surface tension holds each bead together.', beat: 2},
  {from: 403, to: 538, label: 'CABIN PRESSURE: FALLING', title: 'One bead drifts toward Eli.', detail: 'No floor. No direction. No warning.', beat: 3},
  {from: 538, to: 685, label: 'VISUAL WARNING', title: 'It spreads across his visor.', detail: 'A shimmering film covers his eyes.', beat: 4},
  {from: 685, to: 828, label: 'COMMUNICATION LOST', title: "He can't see the seal.", detail: 'The water blurs the controls and the cabin.', beat: 5},
  {from: 828, to: 976, label: 'SUIT BREACH', title: 'A second drop slips inside.', detail: 'Now it is in his helmet with him.', beat: 6},
  {from: 976, to: 1122, label: 'OXYGEN: CRITICAL', title: 'His next breath catches.', detail: 'Panic rises in the sealed helmet.', beat: 7},
  {from: 1122, to: 1280, label: 'MARA // EMERGENCY RESPONSE', title: 'Mara reaches through the cabin.', detail: 'Every movement sends the water drifting.', beat: 8},
  {from: 1280, to: 1464, label: 'FICTIONAL SCENARIO', title: 'Eli drowns inside his helmet.', detail: 'A silent, fictional mission. A preventable danger.', beat: 9},
  {from: 1464, to: 1642, label: 'THE REAL RISK', title: 'In microgravity, water can obstruct vision and breathing.', detail: 'A small leak can become a life-threatening emergency.', beat: 10},
  {from: 1642, to: DURATION, label: 'SPACE WATER // FICTIONAL DRAMATIZATION', title: 'In space, seconds matter.', detail: 'Know the hazard before the alarm.', beat: 11},
];

const stars = Array.from({length: 95}, (_, i) => ({
  x: (i * 193 + 29) % 1080,
  y: (i * 317 + 61) % 1920,
  r: 0.8 + ((i * 7) % 12) / 10,
  phase: i * 13,
}));

const waterDrops = Array.from({length: 13}, (_, i) => ({
  x: 95 + ((i * 173) % 890),
  y: 180 + ((i * 293) % 1400),
  r: 5 + ((i * 11) % 18),
  phase: i * 0.73,
}));

const CaptionCard: React.FC<{caption: Caption; frame: number}> = ({caption, frame}) => {
  const local = frame - caption.from;
  const opacity = interpolate(local, [0, 16, caption.to - caption.from - 16, caption.to - caption.from], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rise = interpolate(local, [0, 18], [28, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const titleLines: string[] = [];
  caption.title.split(' ').forEach((word) => {
    const lastLine = titleLines.length - 1;
    const nextLine = lastLine >= 0 ? `${titleLines[lastLine]} ${word}` : word;
    if (lastLine < 0 || nextLine.length > 35) {
      titleLines.push(word);
    } else {
      titleLines[lastLine] = nextLine;
    }
  });
  const multiline = titleLines.length > 1;

  return (
    <g opacity={opacity} transform={`translate(0 ${rise})`}>
      <rect x="62" y="1450" width="956" height="320" rx="24" fill="#06111e" fillOpacity="0.88" stroke="#a4e6f3" strokeOpacity="0.23" />
      <rect x="62" y="1450" width="8" height="320" rx="4" fill="#69d9ee" />
      <text x="102" y="1515" fill="#7ce5f3" fontSize="27" fontFamily="Arial, sans-serif" fontWeight="700" letterSpacing="5">{caption.label}</text>
      <text x="102" y={multiline ? 1582 : 1600} fill="#f4fbff" fontSize={multiline ? 39 : caption.title.length > 36 ? 42 : 48} fontFamily="Arial, sans-serif" fontWeight="700">
        {titleLines.map((line, index) => <tspan key={index} x="102" dy={index === 0 ? 0 : 48}>{line}</tspan>)}
      </text>
      <text x="102" y={multiline ? 1700 : 1670} fill="#b9cbd8" fontSize="32" fontFamily="Arial, sans-serif">{caption.detail}</text>
    </g>
  );
};

const Astronaut: React.FC<{x: number; y: number; scale: number; accent: string; name: string; frame: number; distressed?: boolean}> = ({
  x, y, scale, accent, name, frame, distressed = false,
}) => {
  const drift = Math.sin(frame / 29 + x) * 12;
  const handFloat = Math.sin(frame / 16) * 8;
  return (
    <g transform={`translate(${x} ${y + drift}) scale(${scale})`}>
      <ellipse cx="0" cy="337" rx="164" ry="28" fill="#020811" fillOpacity="0.7" />
      <path d="M-98 194 Q-160 205 -185 317 L-149 344 Q-99 300 -76 284 L-67 388 L67 388 L78 284 Q107 315 149 344 L185 317 Q160 205 98 194Z" fill="url(#suitFabric)" stroke="#8196a5" strokeWidth="8" />
      <path d="M-54 304 L-58 405 M55 304 L60 405" stroke="#91a8b7" strokeWidth="12" />
      <path d="M-69 386 L-78 433 L-20 433 L-12 388 M69 386 L78 433 L20 433 L12 388" fill="#182b3b" stroke="#7f9aaa" strokeWidth="7" />
      <path d="M-136 233 L-171 316 M136 233 L171 316" stroke="#d7e5eb" strokeWidth="31" strokeLinecap="round" />
      <path d="M-136 233 L-171 316 M136 233 L171 316" stroke="#829aa9" strokeWidth="5" strokeLinecap="round" />
      <g transform={`translate(0 ${handFloat})`}>
        <ellipse cx="-171" cy="316" rx="24" ry="20" fill="#b9d0d8" stroke="#718d9c" strokeWidth="5" />
        <ellipse cx="171" cy="316" rx="24" ry="20" fill="#b9d0d8" stroke="#718d9c" strokeWidth="5" />
      </g>
      <rect x="-58" y="226" width="116" height="74" rx="13" fill="#172b3a" stroke={accent} strokeWidth="6" />
      <circle cx="-25" cy="263" r="9" fill="#76e9f4" />
      <path d="M0 246 H38 M0 266 H38 M0 286 H25" stroke="#93afbf" strokeWidth="5" />
      <path d="M-40 221 Q0 235 40 221" fill="none" stroke="#eef7f9" strokeOpacity="0.55" strokeWidth="4" />
      <rect x="-92" y="190" width="184" height="28" rx="14" fill="#5f7482" stroke="#e1edf2" strokeWidth="5" />
      <rect x="-133" y="211" width="26" height="67" rx="10" fill={accent} />
      <rect x="107" y="211" width="26" height="67" rx="10" fill="#223746" />
      <ellipse cx="0" cy="81" rx="143" ry="155" fill="url(#helmetGlass)" fillOpacity="0.82" stroke="#d8f4ff" strokeOpacity="0.78" strokeWidth="12" />
      <ellipse cx="0" cy="83" rx="119" ry="131" fill="#092033" fillOpacity="0.63" stroke="#6db7cf" strokeOpacity="0.7" strokeWidth="5" />
      <ellipse cx="0" cy="92" rx="91" ry="106" fill="#a97961" fillOpacity="0.92" />
      <path d="M-88 52 Q-82 -16 -14 -38 Q53 -51 82 22 Q48 -2 12 7 Q-27 13 -82 67Z" fill="#1b2630" />
      <path d="M-45 38 Q-30 12 0 10 Q32 10 48 38 Q18 27 -1 31 Q-23 29 -45 38Z" fill="#25323a" />
      <ellipse cx="-38" cy="91" rx="14" ry="11" fill="#ecddc7" />
      <ellipse cx="39" cy="91" rx="14" ry="11" fill="#ecddc7" />
      <circle cx="-38" cy="91" r="5" fill={distressed ? '#ff5264' : '#1b2a33'} />
      <circle cx="39" cy="91" r="5" fill={distressed ? '#ff5264' : '#1b2a33'} />
      <path d="M-39 90 Q-37 96 -35 90 M38 90 Q40 96 42 90" stroke="#dce9ed" strokeWidth="3" strokeLinecap="round" />
      <path d="M-24 137 Q0 126 25 138" fill="none" stroke={distressed ? '#e75668' : '#805d54'} strokeWidth="6" strokeLinecap="round" />
      <path d="M-115 4 Q-82 -57 -20 -69" fill="none" stroke="#fff" strokeOpacity="0.48" strokeWidth="9" strokeLinecap="round" />
      <text x="0" y="478" textAnchor="middle" fill="#eff8ff" fontSize="29" fontFamily="Arial, sans-serif" fontWeight="700" letterSpacing="5">{name}</text>
    </g>
  );
};

const SceneArt: React.FC<{beat: number; frame: number}> = ({beat, frame}) => {
  const danger = beat >= 4 && beat <= 9;
  const bubbleX = interpolate(frame, [490, 820, 1150, 1430], [1000, 735, 630, 780], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bubbleY = interpolate(frame, [490, 820, 1150, 1430], [910, 820, 850, 1060], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bubbleScale = interpolate(frame, [490, 820, 1150, 1430], [0.42, 0.8, 1.12, 1.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pulse = 0.65 + Math.sin(frame / 8) * 0.15;

  return (
    <g>
      <circle cx="795" cy="405" r="232" fill="url(#planet)" opacity="0.84" />
      <path d="M594 403 Q690 333 810 373 T1002 366 M611 458 Q755 414 943 469 M666 293 Q790 351 975 306" fill="none" stroke="#8ac8df" strokeOpacity="0.22" strokeWidth="16" />
      <path d="M-180 640 Q540 520 1260 645 L1260 1260 Q540 1112 -180 1260Z" fill="#091621" stroke="#385265" strokeWidth="17" />
      <path d="M-150 678 Q540 573 1230 680 M-150 1215 Q540 1088 1230 1215" fill="none" stroke="#7892a2" strokeOpacity="0.35" strokeWidth="8" />
      <path d="M132 660 L132 1207 M946 632 L946 1207" stroke="#355164" strokeWidth="22" />
      <Astronaut x={360} y={786} scale={0.75} accent="#4eb7d1" name="MARA" frame={frame} />
      <Astronaut x={736} y={818} scale={0.79} accent={danger ? '#fa5363' : '#e2a84f'} name="ELI" frame={frame + 40} distressed={beat >= 7} />
      <g opacity={beat >= 3 ? 1 : 0.25} transform={`translate(${bubbleX} ${bubbleY}) scale(${bubbleScale})`}>
        <circle r="126" fill="url(#water)" fillOpacity={pulse} stroke="#d6fbff" strokeOpacity="0.9" strokeWidth="5" />
        <ellipse cx="-43" cy="-52" rx="25" ry="52" transform="rotate(35 -43 -52)" fill="#fff" fillOpacity="0.62" />
        <circle cx="39" cy="38" r="38" fill="#93f5ff" fillOpacity="0.17" />
        {beat >= 4 && <path d="M-93 -8 Q-28 -63 81 -24 Q106 2 89 63 Q29 36 -65 68Z" fill="#b8f4ff" fillOpacity={beat >= 7 ? 0.58 : 0.39} stroke="#e6ffff" strokeWidth="4" />}
      </g>
      {waterDrops.map((drop, i) => {
        const y = (drop.y + frame * (0.42 + (i % 4) * 0.08) + Math.sin(frame / 18 + drop.phase) * 25) % 1800 + 60;
        const x = drop.x + Math.sin(frame / 33 + drop.phase) * 34;
        return <g key={i} opacity={0.38 + (i % 3) * 0.12}><circle cx={x} cy={y} r={drop.r} fill="#b8f5ff" fillOpacity="0.55" stroke="#e0fcff" strokeOpacity="0.7" strokeWidth="2" /><ellipse cx={x - drop.r * 0.3} cy={y - drop.r * 0.35} rx={drop.r * 0.19} ry={drop.r * 0.31} fill="#fff" fillOpacity="0.8" /></g>;
      })}
      {beat >= 8 && <path d={`M530 930 Q620 860 ${bubbleX} ${bubbleY}`} fill="none" stroke="#75e5f3" strokeOpacity="0.52" strokeWidth="5" strokeDasharray="12 18" />}
      {beat === 9 && <rect x="0" y="0" width="1080" height="1920" fill="#040914" fillOpacity="0.22" />}
    </g>
  );
};

const SpaceWater: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const activeCaption = captions.find((caption) => frame >= caption.from && frame < caption.to) ?? captions[captions.length - 1];
  const progress = frame / durationInFrames;
  const cameraZoom = interpolate(frame, [0, durationInFrames], [1, 1.04]);

  return (
    <AbsoluteFill style={{backgroundColor: '#030812', overflow: 'hidden'}}>
      <Audio src={staticFile('voiceover.mp3')} durationInFrames={DURATION} />
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="space" cx="50%" cy="48%" r="75%"><stop offset="0%" stopColor="#132b42" /><stop offset="55%" stopColor="#071321" /><stop offset="100%" stopColor="#02050d" /></radialGradient>
          <radialGradient id="planet" cx="38%" cy="30%"><stop offset="0%" stopColor="#b8e8f3" /><stop offset="35%" stopColor="#468cae" /><stop offset="100%" stopColor="#14314d" /></radialGradient>
          <radialGradient id="water" cx="30%" cy="26%"><stop offset="0%" stopColor="#f5ffff" /><stop offset="18%" stopColor="#c7fbff" /><stop offset="60%" stopColor="#5ed4f2" stopOpacity="0.75" /><stop offset="100%" stopColor="#2180b9" stopOpacity="0.34" /></radialGradient>
          <linearGradient id="suitFabric" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor="#f4f8f9" /><stop offset="55%" stopColor="#bccbd3" /><stop offset="100%" stopColor="#718894" /></linearGradient>
          <radialGradient id="helmetGlass" cx="32%" cy="18%"><stop offset="0%" stopColor="#effcff" /><stop offset="23%" stopColor="#93cfdc" stopOpacity="0.48" /><stop offset="100%" stopColor="#0a2b42" stopOpacity="0.9" /></radialGradient>
          <linearGradient id="vignette" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#02050d" stopOpacity="0.8" /><stop offset="28%" stopColor="#02050d" stopOpacity="0" /><stop offset="69%" stopColor="#02050d" stopOpacity="0.06" /><stop offset="100%" stopColor="#02050d" stopOpacity="0.94" /></linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#space)" />
        {stars.map((star, i) => <circle key={i} cx={star.x} cy={star.y} r={star.r} fill="#d8f5ff" opacity={0.32 + (Math.sin(frame / 17 + star.phase) + 1) * 0.23} />)}
        <g transform={`translate(540 940) scale(${cameraZoom}) translate(-540 -940)`}>
          <SceneArt beat={activeCaption.beat} frame={frame} />
        </g>
        <rect width="1080" height="1920" fill="url(#vignette)" />
        <text x="68" y="102" fill="#8de9f5" fontSize="23" fontFamily="Arial, sans-serif" fontWeight="700" letterSpacing="7">DEEP SPACE // INCIDENT FILE</text>
        <text x="1010" y="102" textAnchor="end" fill="#e3f5ff" fillOpacity="0.72" fontSize="22" fontFamily="Arial, sans-serif" letterSpacing="4">02:17 UTC</text>
        <rect x="68" y="125" width="944" height="3" fill="#d4f5ff" fillOpacity="0.18" />
        <rect x="68" y="125" width={944 * progress} height="3" fill="#72d8ee" />
        <CaptionCard caption={activeCaption} frame={frame} />
        <text x="68" y="1840" fill="#7997aa" fontSize="20" fontFamily="Arial, sans-serif" letterSpacing="4">STORY CAPTIONS // FICTIONAL DRAMATIZATION</text>
        <text x="1012" y="1840" textAnchor="end" fill="#7997aa" fontSize="20" fontFamily="Arial, sans-serif" letterSpacing="4">MISSION 07</text>
      </svg>
    </AbsoluteFill>
  );
};

export const VideoRoot: React.FC = () => (
  <Composition
    id="SpaceWater"
    component={SpaceWater}
    durationInFrames={DURATION}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
