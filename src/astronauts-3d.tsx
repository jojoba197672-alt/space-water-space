import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

type CrewMemberProps = {
  x: number;
  accent: string;
  frame: number;
};

const Capsule: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  radius: number;
  length: number;
  color: string;
}> = ({position, rotation = [0, 0, 0], radius, length, color}) => (
  <mesh position={position} rotation={rotation} castShadow receiveShadow>
    <capsuleGeometry args={[radius, length, 8, 16]} />
    <meshStandardMaterial color={color} roughness={0.68} metalness={0.12} />
  </mesh>
);

const Astronaut: React.FC<CrewMemberProps> = ({x, accent, frame}) => {
  const float = Math.sin(frame / 36 + x) * 0.045;
  const tilt = Math.sin(frame / 58 + x) * 0.028;
  const isEli = x > 0;
  const concern = interpolate(frame, isEli ? [380, 660, 900] : [380, 700, 1000], [0, 0.45, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const panic = isEli
    ? interpolate(frame, [760, 1020, 1280], [0, 0.55, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.sin),
    })
    : 0;
  const blink = Math.pow(Math.max(0, Math.cos((frame + x * 30) / 88)), 32);
  const eyeHeight = 0.72 + concern * 0.28 - blink * 0.55;
  const browLift = concern * 0.1;
  const mouthOpen = panic * 0.14;

  return (
    <group position={[x, -1.15 + float, 0]} rotation={[Math.sin(frame / 75 + x) * 0.018, tilt, Math.sin(frame / 48 + x) * 0.014]} scale={1.1}>
      <mesh position={[0, 1.72, -0.48]} castShadow>
        <boxGeometry args={[1.3, 1.72, 0.5]} />
        <meshStandardMaterial color="#3c5360" metalness={0.55} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.58, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.56, 1.05, 10, 24]} />
        <meshStandardMaterial color="#d9e3e7" roughness={0.48} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.1, 0.47]}>
        <boxGeometry args={[0.72, 0.55, 0.14]} />
        <meshStandardMaterial color="#162b3b" metalness={0.52} roughness={0.35} />
      </mesh>
      <mesh position={[-0.23, 1.16, 0.56]}>
        <sphereGeometry args={[0.07, 16, 12]} />
        <meshStandardMaterial color="#66e8f4" emissive="#23b5ce" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.18, 1.22, 0.56]}>
        <boxGeometry args={[0.2, 0.035, 0.025]} />
        <meshStandardMaterial color="#9bb6c2" />
      </mesh>
      <mesh position={[0.18, 1.1, 0.56]}>
        <boxGeometry args={[0.2, 0.035, 0.025]} />
        <meshStandardMaterial color="#9bb6c2" />
      </mesh>
      <mesh position={[-0.48, 2.12, 0]} castShadow>
        <sphereGeometry args={[0.38, 20, 16]} />
        <meshStandardMaterial color="#e4edf0" roughness={0.58} />
      </mesh>
      <mesh position={[0.48, 2.12, 0]} castShadow>
        <sphereGeometry args={[0.38, 20, 16]} />
        <meshStandardMaterial color="#e4edf0" roughness={0.58} />
      </mesh>
      <mesh position={[-0.71, 2.12, 0.19]}>
        <boxGeometry args={[0.17, 0.44, 0.16]} />
        <meshStandardMaterial color={accent} metalness={0.24} roughness={0.45} />
      </mesh>
      <Capsule position={[-0.83, 1.69, 0.02]} rotation={[0, 0, -0.48]} radius={0.22} length={0.55} color="#d6e1e5" />
      <Capsule position={[-1.01, 1.28, 0.08]} rotation={[0, 0, -0.36]} radius={0.19} length={0.48} color="#c4d3d9" />
      <Capsule position={[0.83, 1.69, 0.02]} rotation={[0, 0, 0.48]} radius={0.22} length={0.55} color="#d6e1e5" />
      <Capsule position={[1.01, 1.28, 0.08]} rotation={[0, 0, 0.36]} radius={0.19} length={0.48} color="#c4d3d9" />
      <mesh position={[-1.13, 1.01, 0.1]} castShadow>
        <sphereGeometry args={[0.23, 20, 16]} />
        <meshStandardMaterial color="#aebfc6" metalness={0.18} roughness={0.48} />
      </mesh>
      <mesh position={[1.13, 1.01, 0.1]} castShadow>
        <sphereGeometry args={[0.23, 20, 16]} />
        <meshStandardMaterial color="#aebfc6" metalness={0.18} roughness={0.48} />
      </mesh>
      <Capsule position={[-0.29, 0.48, 0]} radius={0.23} length={0.58} color="#c6d4da" />
      <Capsule position={[0.29, 0.48, 0]} radius={0.23} length={0.58} color="#c6d4da" />
      <mesh position={[-0.3, 0.12, 0.08]} castShadow>
        <boxGeometry args={[0.48, 0.28, 0.67]} />
        <meshStandardMaterial color="#263b49" metalness={0.26} roughness={0.54} />
      </mesh>
      <mesh position={[0.3, 0.12, 0.08]} castShadow>
        <boxGeometry args={[0.48, 0.28, 0.67]} />
        <meshStandardMaterial color="#263b49" metalness={0.26} roughness={0.54} />
      </mesh>

      <mesh position={[0, 3.06, 0.05]} castShadow>
        <sphereGeometry args={[0.57, 32, 24]} />
        <meshStandardMaterial color="#a8755d" roughness={0.86} />
      </mesh>
      <mesh position={[0, 3.43, 0.04]} rotation={[-0.12, 0, 0]}>
        <sphereGeometry args={[0.56, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.47]} />
        <meshStandardMaterial color="#202a32" roughness={0.92} />
      </mesh>
      <mesh position={[-0.2, 3.08, 0.57]} scale={[1, eyeHeight, 1]}>
        <sphereGeometry args={[0.08, 20, 16]} />
        <meshStandardMaterial color="#f2dfc8" roughness={0.55} />
      </mesh>
      <mesh position={[0.2, 3.08, 0.57]} scale={[1, eyeHeight, 1]}>
        <sphereGeometry args={[0.08, 20, 16]} />
        <meshStandardMaterial color="#f2dfc8" roughness={0.55} />
      </mesh>
      <mesh position={[-0.2, 3.08, 0.633]}>
        <sphereGeometry args={[0.035 + panic * 0.008, 16, 12]} />
        <meshStandardMaterial color="#17252c" />
      </mesh>
      <mesh position={[0.2, 3.08, 0.633]}>
        <sphereGeometry args={[0.035 + panic * 0.008, 16, 12]} />
        <meshStandardMaterial color="#17252c" />
      </mesh>
      <Capsule position={[-0.2, 3.21 + browLift, 0.6]} rotation={[0, 0, -0.13 - concern * 0.13]} radius={0.035} length={0.19} color="#332a29" />
      <Capsule position={[0.2, 3.21 + browLift, 0.6]} rotation={[0, 0, 0.13 + concern * 0.13]} radius={0.035} length={0.19} color="#332a29" />
      <mesh position={[0, 2.94, 0.6]}>
        <sphereGeometry args={[0.082, 16, 12]} />
        <meshStandardMaterial color="#b98168" />
      </mesh>
      {panic > 0.12 ? (
        <mesh position={[0, 2.81, 0.59]} scale={[0.085, mouthOpen + 0.045, 0.07]}>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color="#48242b" roughness={0.8} />
        </mesh>
      ) : concern > 0.2 ? (
        <mesh position={[0, 2.82, 0.574]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.11, 0.018, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#81574c" />
        </mesh>
      ) : (
        <mesh position={[0, 2.82, 0.574]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.11, 0.018, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#81574c" />
        </mesh>
      )}

      <mesh position={[0, 3.06, 0.04]}>
        <sphereGeometry args={[0.78, 40, 32]} />
        <meshPhysicalMaterial
          color="#90e9f4"
          metalness={0.35}
          roughness={0.14}
          transparent
          opacity={0.2}
          depthWrite={false}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 3.06, 0.06]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.74, 0.075, 14, 64]} />
        <meshStandardMaterial color="#9bdeeb" metalness={0.74} roughness={0.22} />
      </mesh>
      <mesh position={[-0.54, 3.58, 0.1]} rotation={[0, 0, -0.54]}>
        <boxGeometry args={[0.12, 0.38, 0.035]} />
        <meshBasicMaterial color="#f2ffff" transparent opacity={0.75} />
      </mesh>
      <mesh position={[0.48, 2.55, 0.25]}>
        <sphereGeometry args={[0.16, 20, 16]} />
        <meshStandardMaterial color={accent} metalness={0.42} roughness={0.3} />
      </mesh>
    </group>
  );
};

const WaterEnvelope: React.FC<{frame: number}> = ({frame}) => {
  const radius = interpolate(frame, [420, 620, 900, 1160, 1430], [0.08, 0.24, 0.62, 1.02, 1.28], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const x = interpolate(frame, [420, 760, 1030], [3.35, 2.1, 1.7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const bob = Math.sin(frame / 42) * 0.035;

  if (frame < 420) {
    return null;
  }

  return (
    <group position={[x, 2.22 + bob, 0.52]} scale={radius} rotation={[0.12 + Math.sin(frame / 90) * 0.04, Math.sin(frame / 130) * 0.16, 0.08]}>
      <mesh>
        <sphereGeometry args={[1, 48, 36]} />
        <meshPhysicalMaterial
          color="#62dcf4"
          transparent
          opacity={0.43}
          metalness={0.08}
          roughness={0.035}
          transmission={0.55}
          thickness={0.8}
          ior={1.33}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[-0.34, 0.45, 0.55]} scale={[0.11, 0.29, 0.045]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshBasicMaterial color="#f0ffff" transparent opacity={0.68} />
      </mesh>
      <mesh position={[0.47, -0.27, 0.22]} scale={0.1}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color="#e4fcff" transparent opacity={0.66} />
      </mesh>
    </group>
  );
};

export const AstronautScene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const eliConcerned = frame >= 380;

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none'}}
      camera={{position: [0, 0, 24], fov: 35, near: 0.1, far: 100}}
      gl={{alpha: true, antialias: true}}
      dpr={1}
    >
      <ambientLight intensity={1.45} />
      <directionalLight position={[-4, 7, 8]} intensity={2.5} color="#fff3e2" />
      <directionalLight position={[5, 3, -2]} intensity={2.2} color="#55cbe0" />
      <pointLight position={[0, 5, 6]} intensity={0.7} color="#ffffff" />
      <Astronaut x={-1.7} accent="#48bcd2" frame={frame} />
      <Astronaut x={1.7} accent={eliConcerned ? '#f36b70' : '#e5ad56'} frame={frame + 40} />
      <WaterEnvelope frame={frame} />
    </ThreeCanvas>
  );
};
