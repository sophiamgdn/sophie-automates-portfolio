'use client';
import { useEffect, useRef } from 'react';
import ToolIcon from '@/components/ToolTile';
import { TOOLS } from '@/lib/tools';

// [tool, side, top %, distance across the gutter, tilt, size, phase]
const ITEMS: [string, 'l' | 'r', number, number, number, number, number][] = [
  ['make', 'l', 9, 0.16, -10, 78, 0], ['gmail', 'l', 21, 0.5, 7, 62, 2], ['sheets', 'l', 79, 0.28, -6, 72, 4],
  ['zapier', 'r', 11, 0.42, 9, 78, 1], ['drive', 'r', 22, 0.12, -7, 62, 3], ['n8n', 'r', 80, 0.36, 8, 68, 5],
];

export default function FloatingTools() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      root.current?.querySelectorAll<HTMLElement>('.ft').forEach((el) => {
        el.style.setProperty('--py', `${Math.sin(y / 520 + Number(el.dataset.phase)) * 42}px`);
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={root} className="float-tools" aria-hidden="true">
      {ITEMS.map(([id, side, top, x, rot, size, phase]) => (
        <div key={id} className="ft" data-phase={phase}
          style={{ top: `${top}%`, [side === 'l' ? 'left' : 'right']: `calc(var(--gutter) * ${x})`, ['--s' as any]: `${size}px`, ['--rot' as any]: `${rot}deg`, ['--d' as any]: `${phase * -1.2}s` }}>
          <span className="ft-inner"><ToolIcon id={id} /></span>
          {TOOLS[id].learning && <span className="ft-badge">learning</span>}
        </div>))}
    </div>
  );
}
