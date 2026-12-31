import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
} from 'react';
import { Hand, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { Gravity, projection, clamp } from './physics';
const Renderer = lazy(() => import('./Renderer'));

export class SceneGuard extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
let webgl: boolean | undefined;
export function available() {
  if (webgl === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      webgl = !!gl;
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
export function useVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    let inside = false;
    const check = () => setVisible(inside && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inside = e.isIntersecting;
      check();
    });
    io.observe(el);
    document.addEventListener('visibilitychange', check);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  return { ref, visible };
}
export type Quality = 'Auto' | 'Low' | 'Still';
export function Scene({
  small = false,
  quality,
  setQuality,
}: {
  small?: boolean;
  quality: Quality;
  setQuality?: (q: Quality) => void;
}) {
  const { ref, visible } = useVisible();
  const [sim] = useState(() => new Gravity());
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [haptics, setHaptics] = useState(false);
  const [speed, setSpeed] = useState(1);
  const controls = useRef<HTMLDivElement>(null);
  const [reset, setReset] = useState(0);
  const show = useCallback(() => setReady(true), []);
  const fail = useCallback(() => setFailed(true), []);
  const live = !failed && quality !== 'Still';
  useEffect(() => {
    if (visible && live) {
      if (available()) setLoaded(true);
      else fail();
    }
    if (!live) setReady(false);
  }, [visible, live, fail]);
  useEffect(() => {
    if (small || !visible || !live) return;
    const onScroll = () => {
      sim.scroll = clamp(window.scrollY / (ref.current?.offsetHeight || 1), 0, 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sim, ref, visible, live, small]);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!controls.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        controls.current?.querySelector<HTMLButtonElement>('button:last-of-type')?.focus();
      }
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  function coords(e: PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    const { cx, cy, rad } = projection(r.width, r.height, small);
    const scale = rad * sim.view.zoom * (1 + sim.scroll * 0.35);
    return [
      (e.clientX - r.left - cx) / scale,
      (cy + r.top - e.clientY + sim.scroll * r.height * 0.09) / scale,
      scale,
    ];
  }
  function restore() {
    sim.reset();
    setReset((v) => v + 1);
  }
  return (
    <>
      <div className={'universe ' + (small ? 'distant' : '')} ref={ref}>
        {loaded && live && (
          <div className={'surface ' + (ready ? 'ready' : '')} aria-hidden>
            <SceneGuard onError={fail}>
              <Suspense fallback={null}>
                <Renderer
                  sim={sim}
                  ready={show}
                  fail={fail}
                  small={small}
                  active={visible}
                  low={small || quality === 'Low'}
                />
              </Suspense>
            </SceneGuard>
          </div>
        )}
        {!small && live && (
          <div
            className="gesture"
            tabIndex={0}
            role="group"
            aria-label="Black hole. Drag or use arrow keys to rotate, plus and minus to zoom, and Home to reset."
            onKeyDown={(e) => {
              const key = e.key;
              if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', 'Home'].includes(key))
                return;
              e.preventDefault();
              if (key === 'Home') restore();
              else if (['+', '=', '-'].includes(key))
                sim.target.zoom = clamp(sim.target.zoom + (key === '-' ? -0.1 : 0.1), 0.72, 1.36);
              else
                sim.rotate(
                  key === 'ArrowRight' ? 0.06 : key === 'ArrowLeft' ? -0.06 : 0,
                  key === 'ArrowUp' ? 0.03 : key === 'ArrowDown' ? -0.03 : 0,
                );
            }}
            onPointerDown={(e) => {
              const [x, y, scale] = coords(e);
              e.currentTarget.setPointerCapture(e.pointerId);
              sim.down(e.pointerId, x, y, (e.pointerType === 'touch' ? 15 : 9) / scale);
            }}
            onPointerMove={(e) => {
              const [x, y] = coords(e);
              sim.move(e.pointerId, x, y);
            }}
            onPointerUp={(e) => {
              sim.up(e.pointerId, true);
              if (haptics && e.pointerType === 'touch' && sim.pulse === 0) navigator.vibrate(12);
            }}
            onLostPointerCapture={(e) => sim.up(e.pointerId, false)}
            onPointerLeave={() => {
              sim.pointerActive = false;
              sim.pointer = [10, 10];
            }}
          />
        )}
      </div>
      {!small && (
        <div className="scene-controls" ref={controls}>
          {live && (
            <>
              <span className="drag-hint">
                <Hand size={17} /> Drag to rotate
              </span>
              <button title="Reset view" aria-label="Reset view" className="round" onClick={restore}>
                <RotateCcw key={reset} className={reset ? 'spin' : ''} size={18} />
              </button>
            </>
          )}
          <button
            className="round"
            aria-label="Scene settings"
            title="Scene settings"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <SlidersHorizontal size={18} />}
          </button>
          {open && (
            <div className="panel">
              <strong>Scene quality</strong>
              {failed ? (
                <p>WebGL is unavailable. Showing a still view.</p>
              ) : (
                <>
                  <div className="options">
                    {(['Auto', 'Low', 'Still'] as const).map((q) => (
                      <button key={q} aria-pressed={q === quality} onClick={() => setQuality?.(q)}>
                        {q}
                      </button>
                    ))}
                  </div>
                  {live && (
                    <label className="flow-control">
                      <span>
                        Flow speed <output>{speed.toFixed(2).replace(/0$/, '')}×</output>
                      </span>
                      <input
                        aria-label="Flow speed"
                        type="range"
                        min=".25"
                        max="2"
                        step=".25"
                        value={speed}
                        onChange={(e) => {
                          sim.speed = e.currentTarget.valueAsNumber;
                          setSpeed(sim.speed);
                        }}
                      />
                    </label>
                  )}
                  {'vibrate' in navigator && navigator.maxTouchPoints > 0 && live && (
                    <label className="haptics">
                      <input
                        type="checkbox"
                        checked={haptics}
                        onChange={(e) => setHaptics(e.target.checked)}
                      />{' '}
                      Touch feedback
                    </label>
                  )}
                  <p>
                    {live
                      ? 'Drag to rotate or move a particle. Tap for ripples. Pinch to zoom, or focus the scene and use arrow keys and + / −.'
                      : 'Motion is paused. Choose Auto or Low to interact.'}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
