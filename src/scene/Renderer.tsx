import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AdditiveBlending,
  DataTexture,
  LinearFilter,
  RedFormat,
  RepeatWrapping,
  Vector2,
  BufferAttribute,
  ShaderMaterial,
  NoToneMapping,
} from 'three';
import fragmentShader from './horizon.frag?raw';
import { clamp, Gravity, projection } from './physics';

function makeNoise() {
  let seed = 1437;
  const bytes = Uint8Array.from({ length: 512 * 512 }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed >>> 24;
  });
  const tex = new DataTexture(bytes, 512, 512, RedFormat);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.minFilter = tex.magFilter = LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
type Props = {
  sim: Gravity;
  small: boolean;
  low: boolean;
  active: boolean;
  ready: () => void;
  fail: () => void;
};
function Horizon({ sim, small, low, active, ready, fail }: Props) {
  const { gl, invalidate, setDpr, size } = useThree();
  const compact = size.width < 760;
  const maxDpr = Math.max(
    1,
    Math.min(
      devicePixelRatio,
      compact ? 2 : 1.75,
      Math.sqrt(3000000 / Math.max(1, size.width * size.height)),
    ),
  );
  const uniforms = useMemo(
    () => ({
      size: { value: new Vector2() },
      center: { value: new Vector2() },
      pointer: { value: new Vector2() },
      radius: { value: 1 },
      opening: { value: 0.17 },
      t: { value: 0 },
      tilt: { value: 0 },
      noiseTex: { value: makeNoise() },
      wave: { value: new Vector2() },
      pulse: { value: 10 },
      orbit: { value: 0 },
    }),
    [],
  );
  const mat = useRef<ShaderMaterial>(null!);
  const pos = useMemo(() => new BufferAttribute(new Float32Array(180 * 3), 3), []);
  const quality = useRef({ frames: 0, seconds: 0, dpr: 1 });
  const shown = useRef(false);
  useEffect(
    () => () => {
      uniforms.noiseTex.value.dispose();
    },
    [uniforms],
  );
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener('webglcontextlost', fail);
    return () => canvas.removeEventListener('webglcontextlost', fail);
  }, [gl, fail]);
  useEffect(() => {
    quality.current = { frames: 0, seconds: 0, dpr: low ? 0.85 : maxDpr };
    setDpr(quality.current.dpr);
    if (!active) return;
    let frame = 0;
    const interval = 1000 / (small ? 24 : low ? 30 : 60);
    let next = performance.now();
    // Accumulate fractional frame time on 90/120/144 Hz displays instead
    // of rounding every deadline to the next screen refresh.
    function tick(now: number) {
      if (now >= next - 0.5) {
        invalidate();
        next = now - next > interval ? now + interval : next + interval;
      }
      frame = requestAnimationFrame(tick);
    }
    tick(0);
    return () => cancelAnimationFrame(frame);
  }, [active, small, low, invalidate, setDpr, maxDpr]);
  useFrame(({ size: { width: w, height: h } }, delta) => {
    if (!active) return;
    const dt = Math.min(0.12, delta) * (small ? 0.24 : 1);
    const perf = quality.current;
    if (delta < 0.6 && !low) {
      perf.seconds += delta;
      perf.frames++;
      if (perf.seconds > 2) {
        const fps = perf.frames / perf.seconds;
        const dpr = clamp(perf.dpr + (fps < 40 ? -0.18 : fps > 57 ? 0.08 : 0), 1, maxDpr);
        if (dpr !== perf.dpr) {
          setDpr(dpr);
          perf.dpr = dpr;
        }
        perf.frames = perf.seconds = 0;
      }
    }
    sim.step(dt);
    const { cx, cy, rad } = projection(w, h, small);
    const scale = rad * sim.view.zoom * (1 + sim.scroll * 0.35);
    const angle = sim.inclination;
    const u = mat.current.uniforms;
    u.size.value.set(w, h);
    u.center.value.set(cx, h - cy - sim.scroll * h * 0.09);
    u.radius.value = scale;
    u.tilt.value = angle;
    u.opening.value = sim.elevation;
    u.t.value = sim.time;
    u.orbit.value = sim.orbit;
    u.pulse.value = sim.pulse;
    u.wave.value.set(sim.wave[0], sim.wave[1]);
    u.pointer.value.set(sim.skyOffset[0], sim.skyOffset[1]);
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const elevation = sim.elevation;
    const count = small ? 36 : low ? 72 : compact ? 104 : 180;
    sim.particles.forEach((p, i) => {
      if (i >= count) {
        pos.setXYZ(i, 3, 3, 0);
        return;
      }
      const dx = sim.pointer[0] - p.x,
        dy = sim.pointer[1] - p.y;
      const pull = 0.009 / (0.014 + dx * dx + dy * dy);
      if (i !== sim.grab) {
        p.a += dt * sim.speed * ((p.speed * 2.12) / Math.pow(p.r, 1.5) + pull * 0.44);
        p.r = clamp(p.r + p.drift * dt, 1.11, 4);
        p.drift *= Math.exp(-dt * 2.3);
      }
      const a = p.a + sim.orbit * 0.12;
      const x = Math.cos(a) * p.r,
        y = Math.sin(a) * p.r * (elevation + p.inc) + p.lift;
      p.x = x * c - y * s + dx * pull;
      p.y = x * s + y * c + dy * pull;
      const hidden = y > 0 && Math.hypot(p.x, p.y) < 1.015;
      pos.setXYZ(
        i,
        hidden ? 3 : (2 * (cx + scale * p.x)) / w - 1,
        (2 * (u.center.value.y + scale * p.y)) / h - 1,
        0,
      );
    });
    pos.needsUpdate = true;
    if (!shown.current) {
      shown.current = true;
      requestAnimationFrame(ready);
    }
  });
  return (
    <>
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={mat}
          uniforms={uniforms}
          depthWrite={false}
          depthTest={false}
          vertexShader="varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}"
          fragmentShader={fragmentShader}
        />
      </mesh>
      <points frustumCulled={false} renderOrder={2}>
        <bufferGeometry>
          <primitive attach="attributes-position" object={pos} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          blending={AdditiveBlending}
          depthTest={false}
          depthWrite={false}
          vertexShader="void main(){gl_Position=vec4(position.xy,0.,1.);gl_PointSize=gl_VertexID<36?6.:2.5;}"
          fragmentShader={`void main(){
          float d=length(gl_PointCoord-.5);
          gl_FragColor=vec4(vec3(.93),exp(-d*12.)+.09*exp(-d*5.));
          #include <colorspace_fragment>
        }`}
        />
      </points>
      {!low && !compact && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.72} intensity={0.14} levels={5} />
        </EffectComposer>
      )}
    </>
  );
}
export default function Renderer(props: Props) {
  const [options] = useState(() => ({
    antialias: false,
    alpha: false,
    toneMapping: NoToneMapping,
    powerPreference: props.low ? ('low-power' as const) : ('high-performance' as const),
  }));
  return (
    <Canvas frameloop="demand" gl={options} dpr={1} fallback={null}>
      <Horizon {...props} />
    </Canvas>
  );
}
