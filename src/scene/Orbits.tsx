import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { useMemo, useRef, type RefObject } from 'react';
import { Euler, Vector3 } from 'three';

type Props = {
  items: string[][];
  selected: number;
  select: (i: number) => void;
  active: boolean;
  low: boolean;
};
const turn = Math.PI * 2;
const inclination = new Euler(0.58, 0.08, -0.18);
function System({
  labels,
  paused,
}: {
  labels: RefObject<HTMLDivElement | null>;
  paused: RefObject<boolean>;
}) {
  const phase = useRef(0.16);
  const v = useMemo(() => new Vector3(), []);
  const points = useMemo(
    () =>
      Array.from(
        { length: 121 },
        (_, i) =>
          [Math.cos((i * turn) / 120) * 3, Math.sin((i * turn) / 120) * 3, 0] as [number, number, number],
      ),
    [],
  );
  useFrame(({ camera, size }, dt) => {
    if (!paused.current) phase.current += Math.min(dt, 0.04) * 0.047;
    const children = labels.current?.children;
    if (!children) return;
    // Project each point into the DOM so the labels stay sharp and keyboard-accessible.
    const boxes = Array.from(children, (child, i) => {
      const node = child as HTMLElement;
      const a = (i * turn) / children.length + phase.current + Math.PI * 0.5;
      v.set(3 * Math.cos(a), 3 * Math.sin(a), 0)
        .applyEuler(inclination)
        .project(camera);
      return {
        node,
        x: v.x * size.width * 0.5,
        y: -v.y * size.height * 0.5,
        w: node.offsetWidth / 2,
        h: node.offsetHeight / 2,
      };
    });
    // On small screens separate nearby labels while keeping them on the plot.
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < boxes.length; i++) {
        const a = boxes[i];
        for (let j = 0; j < i; j++) {
          const b = boxes[j];
          const overlapX = a.w + b.w + 5 - Math.abs(a.x - b.x);
          const overlapY = a.h + b.h + 5 - Math.abs(a.y - b.y);
          if (overlapX <= 0 || overlapY <= 0) continue;
          const axis = overlapX < overlapY ? 'x' : 'y';
          const delta = (axis === 'x' ? overlapX : overlapY) * 0.5 * (a[axis] < b[axis] ? -1 : 1);
          a[axis] += delta;
          b[axis] -= delta;
        }
        a.x = Math.max(a.w - size.width / 2, Math.min(size.width / 2 - a.w, a.x));
      }
    }
    for (const { node, x, y } of boxes) {
      node.style.transform = 'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px)';
      node.style.visibility = 'visible';
    }
  });
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[-3, 4, 2]} intensity={120} color="#ffffff" />
      <mesh>
        <sphereGeometry args={[0.73, 64, 48]} />
        <meshStandardMaterial color="#4b4c50" roughness={0.48} />
      </mesh>
      {[0.54, 0.8, 1, 1.22].map((n, i) => (
        <Line
          key={n}
          points={points}
          scale={n}
          rotation={inclination}
          color={i === 2 ? '#bfc1c5' : '#5d6064'}
          transparent
          opacity={i === 2 ? 0.8 : 0.48}
        />
      ))}
    </>
  );
}
export default function Orbits({ active, low, items, selected, select }: Props) {
  const labels = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  return (
    <>
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={low ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 13], fov: 35 }}
      >
        <System labels={labels} paused={paused} />
      </Canvas>
      <div ref={labels}>
        {items.map(([skill, , short], i) => (
          <button
            className="node"
            key={skill}
            aria-label={skill}
            aria-pressed={selected === i}
            onPointerEnter={() => (paused.current = true)}
            onPointerLeave={() => (paused.current = false)}
            onFocus={() => (paused.current = true)}
            onBlur={() => (paused.current = false)}
            onClick={() => select(i)}
          >
            {short || skill}
          </button>
        ))}
      </div>
    </>
  );
}
