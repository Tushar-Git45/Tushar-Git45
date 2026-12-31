import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Orbit, Sparkles } from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

interface SphereTag {
  label: string;
  categoryId: string;
  baseX: number;
  baseY: number;
  baseZ: number;
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const stageRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const activeCatRef = useRef<string>('all');

  useEffect(() => {
    activeCatRef.current = activeCategory;
  }, [activeCategory]);

  const allTags = useMemo<SphereTag[]>(() => {
    const flat = RESUME.skills.flatMap((cat) =>
      cat.items.map((item) => ({ label: item, categoryId: cat.id }))
    );
    const n = flat.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return flat.map((entry, idx) => {
      const y = 1 - (idx / (n - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * idx;
      return {
        ...entry,
        baseX: Math.cos(theta) * radius,
        baseY: y,
        baseZ: Math.sin(theta) * radius,
      };
    });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rotX = 0.25;
    let rotY = 0;
    let velX = 0.0022;
    let velY = 0.0065;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.005;
      velX = dy * 0.005;
      rotY += velY;
      rotX += velX;
    };

    const onUp = () => {
      dragging = false;
    };

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);

    const draw = () => {
      if (!dragging && !prefersReducedMotion) {
        rotY += velY;
        rotX += velX;
        velY += (0.0055 - velY) * 0.03;
        velX += (0.0018 - velX) * 0.03;
      }

      const rect = stage.getBoundingClientRect();
      const sphereRadius = Math.min(rect.width, rect.height) * 0.36;
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cat = activeCatRef.current;

      allTags.forEach((tag, i) => {
        const el = tagRefs.current[i];
        if (!el) return;

        // Rotate Y then X
        const x1 = tag.baseX * cosY - tag.baseZ * sinY;
        const z1 = tag.baseX * sinY + tag.baseZ * cosY;
        const y2 = tag.baseY * cosX - z1 * sinX;
        const z2 = tag.baseY * sinX + z1 * cosX;

        const depth = (z2 + 1.4) / 2.4;
        const scale = 0.68 + depth * 0.48;
        const isMatch = cat === 'all' || tag.categoryId === cat;
        const opacity = isMatch ? 0.32 + depth * 0.68 : 0.14 + depth * 0.12;

        el.style.transform = `translate(-50%, -50%) translate3d(${(x1 * sphereRadius).toFixed(1)}px, ${(y2 * sphereRadius).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100));
      });

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
    };
  }, [allTags]);

  const visibleCategories =
    activeCategory === 'all'
      ? RESUME.skills
      : RESUME.skills.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 04 // Technical Stack
          </span>
          <h2 className="section-title">
            3D Skills <span className="accent">Constellation</span>
          </h2>
          <p className="section-desc">
            Drag to rotate the 3D skill sphere or filter by domain to inspect every language,
            library, database, and BI tool in the stack.
          </p>
        </motion.div>

        <div className="skills-layout">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <Tilt3DCard disableTilt>
              <div className="orbit-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--crimson-400)',
                    letterSpacing: '0.1em',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Orbit size={14} /> INTERACTIVE 3D SPHERE
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {allTags.length} SKILLS
                  </span>
                </div>

                <div ref={stageRef} className="orbit-stage" aria-label="Interactive 3D skills sphere">
                  <div className="orbit-ring-deco" aria-hidden="true" />
                  <div
                    className="orbit-ring-deco"
                    style={{ inset: '28%', borderStyle: 'solid', opacity: 0.45 }}
                    aria-hidden="true"
                  />
                  {allTags.map((tag, idx) => {
                    const isMatch = activeCategory !== 'all' && tag.categoryId === activeCategory;
                    const isDimmed = activeCategory !== 'all' && tag.categoryId !== activeCategory;
                    return (
                      <span
                        key={`${tag.categoryId}-${tag.label}`}
                        ref={(el) => {
                          tagRefs.current[idx] = el;
                        }}
                        className={`orbit-tag ${isMatch ? 'highlighted' : ''} ${isDimmed ? 'dimmed' : ''}`}
                      >
                        {tag.label}
                      </span>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Sparkles size={12} color="#ff4757" /> Drag &amp; flick to spin in 3D
                  </span>
                  <span>Auto-orbiting</span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          <div>
            <div className="filter-pills" role="tablist" aria-label="Skill category filter">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                All ({allTags.length})
              </button>
              {RESUME.skills.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>

            <div className="skill-cards-grid">
              {visibleCategories.map((cat) => {
                const spanFull =
                  visibleCategories.length === 1 ||
                  (activeCategory === 'all' && cat.id === 'visualization');
                return (
                  <motion.div
                    key={cat.id}
                    layout
                    className={spanFull ? 'skill-card-span-2' : undefined}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28 }}
                  >
                    <Tilt3DCard maxTilt={4}>
                      <div className="skill-card-inner">
                        <div>
                          <h3 className="skill-card-title">{cat.label}</h3>
                          <p className="skill-card-desc">{cat.description}</p>
                        </div>
                        <div className="chip-row">
                          {cat.items.map((item) => (
                            <span key={item} className="chip chip-crimson">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Tilt3DCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
