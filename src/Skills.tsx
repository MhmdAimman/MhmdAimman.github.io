import { lazy, Suspense, useEffect, useState } from 'react';
import { Orbit, List } from 'lucide-react';
import { skills } from './data/portfolio';
import { available, SceneGuard, useVisible, type Quality } from './scene/Scene';
const Orbits = lazy(() => import('./scene/Orbits'));
export function Skills({ quality }: { quality: Quality }) {
  const { ref, visible } = useVisible();
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const [list, setList] = useState(false);
  const [enabled, setEnabled] = useState<boolean>();
  const { items } = skills[group];
  const still = quality === 'Still';
  useEffect(() => {
    if (visible && !still && enabled === undefined) setEnabled(available());
  }, [visible, enabled, still]);
  const orbit = !list && !still && enabled !== false;
  return (
    <section id="skills" className="section skills">
      <div className="wrap" ref={ref}>
        <div className="section-title">
          <h2>
            Skills<span>.</span>
          </h2>
          {!still && enabled !== false && (
            <div className="options">
              <button aria-pressed={!list} onClick={() => setList(false)}>
                <Orbit size={16} /> Orbit
              </button>
              <button aria-pressed={list} onClick={() => setList(true)}>
                <List size={16} /> List
              </button>
            </div>
          )}
        </div>
        <div className="split">
          <div className="groups">
            {skills.map(({ group: title }, i) => (
              <button
                key={title}
                aria-pressed={i === group}
                onClick={() => {
                  setIndex(0);
                  setGroup(i);
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <div className="skill-display">
            {orbit ? (
              <>
                <div className="orbits">
                  {enabled && (
                    <SceneGuard onError={() => setEnabled(false)}>
                      <Suspense fallback={null}>
                        <Orbits
                          items={items}
                          selected={index}
                          select={setIndex}
                          active={visible}
                          low={quality === 'Low'}
                        />
                      </Suspense>
                    </SceneGuard>
                  )}
                </div>
                <div className="explain" aria-live="polite">
                  <h3>{items[index][0]}</h3>
                  <p>{items[index][1]}</p>
                </div>
              </>
            ) : (
              <dl>
                {items.map(([title, desc]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{desc}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
