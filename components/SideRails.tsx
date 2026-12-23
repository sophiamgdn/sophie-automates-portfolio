'use client';
import { useEffect, useRef } from 'react';

export default function SideRails() {
  const fill = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      if (num.current) num.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <aside className="side-rail side-rail-left" aria-hidden="true">
        <span className="rail-label">Automation &amp; workflow · Cebu, PH</span>
        <span className="rail-line"><span ref={fill} className="rail-fill" /></span>
        <span className="rail-num mono"><span ref={num}>00</span>%</span>
      </aside>
      <aside className="side-rail side-rail-right" aria-label="Quick links">
        <a className="rail-link" href="/contact">Start a project ↗</a>
        <span className="rail-line"><span className="rail-tick" /></span>
        <span className="rail-status"><i className="status-dot" /> Available · 2026</span>
      </aside>
    </>
  );
}
