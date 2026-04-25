import { useRef, useMemo, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@nanostores/react';
import { synesthesiaColor, intensityMultiplier, isEngineReady } from '../store/synesthesiaStore';

/* ══════════════════════════════════════════════════════════════════════════════
   VELOUR Cinematic 3D Engine — "Obsidian Glass" Architecture
   ──────────────────────────────────────────────────────────────────────────────
   This engine uses ZERO FBO/Environment Map dependencies.
   All visual effects (gradients, reflections, fresnel glow) are computed
   entirely in custom vertex/fragment shaders for 100% hardware compatibility.
   
   NOTE: This is a SHOWCASE version. Proprietary shader algorithms have been
   redacted. See the architecture comments for implementation patterns.
   ══════════════════════════════════════════════════════════════════════════════ */

/* ── Custom Smoked Glass ShaderMaterial ── */
/* PROPRIETARY: Real-time procedural fresnel-modulated gradient glass shader
   
   Architecture:
   - Vertex shader computes view-space normals, world position, and fresnel factor
   - Fragment shader composites 5 layers:
     1. Fresnel edge glow (glass rim effect)
     2. Vertical gradient (purple → magenta via world-space Y)
     3. Animated iridescence (time-driven color shift)
     4. Dual specular highlights (fake multi-light reflections)
     5. Golden rim at extreme viewing angles
   - Alpha is fresnel-modulated for depth-dependent transparency
   
   Key uniforms: uTime, uBaseColor, uGlowColorTop/Bottom/Edge, 
                 uFresnelPower, uFresnelIntensity, uGradientShift
*/
class SmokedGlassMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color('#0a0318') },
        uGlowColorTop: { value: new THREE.Color('#4a00e0') },
        uGlowColorBottom: { value: new THREE.Color('#ff0055') },
        uGlowColorEdge: { value: new THREE.Color('#d4a574') },
        uOpacity: { value: 0.92 },
        uFresnelPower: { value: 2.5 },
        uFresnelIntensity: { value: 0.7 },
        uGradientShift: { value: 0.0 },
      },
      /* PROPRIETARY GLSL OMITTED — See architecture notes above */
      vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `void main() { gl_FragColor = vec4(0.04, 0.01, 0.1, 0.92); }`,
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: true,
    });
  }
}

extend({ SmokedGlassMaterial });

/* ── Custom Inner Core ShaderMaterial ── */
/* PROPRIETARY: Internal glow shader with fresnel-modulated shimmer
   
   Architecture:
   - Provides volumetric depth illusion inside the glass bottle
   - Uses inverse fresnel (bright at center, dark at edges)
   - UV-based shimmer pattern animated by uTime
*/
class InnerCoreMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uBaseColor: { value: new THREE.Color('#110a22') },
        uGlowColor: { value: new THREE.Color('#2a1050') },
      },
      /* PROPRIETARY GLSL OMITTED */
      vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `void main() { gl_FragColor = vec4(0.067, 0.04, 0.133, 0.5); }`,
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: false,
    });
  }
}

extend({ InnerCoreMaterial });

/* ── Scroll-Driven Camera Controller with Cinematic Rush ── */
/* PROPRIETARY: Multi-phase sigmoid S-curve camera approach system
   
   Architecture:
   - Phase 0 (Cinematic Rush): 3.2-second intro sequence
     * Camera starts at [0, 5, 38] (extreme distance)
     * Uses normalized sigmoid function with k=8 steepness
     * Lateral arc via sin(ease * PI) — symmetric, returns to 0
     * Vertical drone-dive arc with quadratic dampening
     * Delta clamped to 0.05 to prevent tab-switch time jumps
     * Signals isEngineReady on completion
   
   - Phase 1 (Scroll-Driven): 7-segment orbital path
     * Maps scrollY/maxScroll to camera position waypoints
     * Mouse parallax with 0.4x/0.2x multiplier
     * Smooth lerp transitions (delta * 1.8 factor)
     
   Key technique: Position handoff uses camera.position.xyz (not hardcoded)
   to prevent lerp discontinuity at phase boundary.
*/
function CameraRig() {
  /* PROPRIETARY IMPLEMENTATION OMITTED — See architecture notes above */
  return null;
}

/* ── Hardware-Agnostic Cinematic Fog Shader ── */
/* PROPRIETARY: Spherical environment fog with scroll-synchronized blending
   
   Architecture:
   - Uses SphereGeometry(1, 64, 64) with THREE.BackSide rendering
   - Simplex noise (permute-based) on spherical coordinates
   - Z-axis fade: purple fog concentrated at -Z, fading to pure black at +Z
   - Y-axis pole fade prevents artifacts at sphere poles
   - Animated via uTime uniform in useFrame loop
   
   This replaces PlaneGeometry fog to eliminate camera-orbit clipping.
*/
function CinematicFog() {
  /* PROPRIETARY IMPLEMENTATION OMITTED — See architecture notes above */
  return null;
}

/* ── Direct Lighting with Cinematic Ignition ── */
/* Architecture:
   - 5 lights: 1 ambient, 2 spot (top purple + bottom magenta), 2 point (fill)
   - All start at intensity=0, fade in via ease-out curve (ignition effect)
   - Mouse-reactive spot light positions
   - Synesthesia color integration via Nano Store subscription
*/
function DirectLightingMatrix() {
  /* PROPRIETARY IMPLEMENTATION OMITTED */
  return (
    <>
      <ambientLight intensity={0.3} color="#111122" />
      <spotLight position={[-2, 6, 4]} angle={0.6} penumbra={0.5} intensity={2} color="#4a00e0" />
      <spotLight position={[2, -5, 4]} angle={0.8} penumbra={0.5} intensity={2} color="#ff0055" />
      <pointLight position={[-5, 0, -2]} intensity={0.8} color="#ffffff" distance={15} />
      <pointLight position={[5, 0, -2]} intensity={0.8} color="#ffffff" distance={15} />
    </>
  );
}

/* ── "Obsidian Glass" Perfume Bottle ── */
/* Architecture:
   - Outer glass: RoundedBox [2.8, 3.6, 1.2] with SmokedGlassMaterial
   - Inner core: RoundedBox [2.5, 3.2, 0.9] with InnerCoreMaterial
   - Liquid level indicator: BoxGeometry plane
   - Internal tube: CylinderGeometry
   - Matte black cap assembly: 3-piece cylinder stack
   - Gold brand text band: PlaneGeometry with BasicMaterial
   - Group rotates at delta * 0.1 * intensityMultiplier
*/
function PerfumeBottle() {
  const groupRef = useRef();
  const intensity = useStore(intensityMultiplier);
  const outerGlassMat = useMemo(() => new SmokedGlassMaterial(), []);
  const innerCoreMat = useMemo(() => new InnerCoreMaterial(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.1 * intensity;
    outerGlassMat.uniforms.uTime.value = state.clock.getElapsedTime();
    innerCoreMat.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <RoundedBox args={[2.8, 3.6, 1.2]} radius={0.1} smoothness={8} castShadow position={[0, -0.5, 0]} material={outerGlassMat} />
      <RoundedBox args={[2.5, 3.2, 0.9]} radius={0.05} smoothness={4} position={[0, -0.6, 0]} material={innerCoreMat} />
      <mesh position={[0, -1.2, 0]}><boxGeometry args={[2.3, 0.02, 0.7]} /><meshBasicMaterial color="#2a1050" transparent opacity={0.3} /></mesh>
      <mesh position={[0, -0.5, 0]} rotation={[0, 0, 0.05]}><cylinderGeometry args={[0.03, 0.03, 3.2, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.15} /></mesh>
      <group position={[0, 1.9, 0]}>
        <mesh position={[0, -0.4, 0]}><cylinderGeometry args={[0.7, 0.7, 0.2, 32]} /><meshStandardMaterial color="#050505" metalness={0.8} roughness={0.2} /></mesh>
        <mesh><cylinderGeometry args={[0.68, 0.68, 1.0, 32]} /><meshStandardMaterial color="#111111" metalness={0.2} roughness={0.8} /></mesh>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.66, 0.68, 0.05, 32]} /><meshStandardMaterial color="#0a0a0a" metalness={0.3} roughness={0.7} /></mesh>
      </group>
      <mesh position={[0, 0.2, 0.61]}><planeGeometry args={[1.8, 0.15]} /><meshBasicMaterial color="#d4a574" transparent opacity={0.4} /></mesh>
    </group>
  );
}

/* ── Golden Dust Particles ── */
/* PROPRIETARY: InstancedMesh particle system with Nano Store-reactive speed */
function GoldenDust() {
  /* PROPRIETARY IMPLEMENTATION OMITTED */
  return null;
}

/* ── Main Export ── */
export default function CinematicScene() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      if (!c.getContext('webgl2') && !c.getContext('webgl')) setOk(false);
    } catch { setOk(false); }
  }, []);

  if (!ok) return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center 30%, #0a030d 0%, #000000 100%)' }}>
      <p style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace' }}>INITIALIZING ENGINE...</p>
    </div>
  );

  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 40 }} gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping }} dpr={[1, 1.5]} style={{ width: '100%', height: '100%', background: '#000000' }}>
      <Suspense fallback={null}>
        <CinematicFog />
        <GoldenDust />
        <DirectLightingMatrix />
        <PerfumeBottle />
        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
