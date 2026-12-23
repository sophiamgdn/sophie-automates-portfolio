'use client';
import { useEffect, useState } from 'react';

export default function CaseRail({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-25% 0px -65% 0px' });
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="case-rail" aria-label="Case study sections">
      <p>On this page</p>
      <ol>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>{i.title}</a></li>)}</ol>
    </nav>
  );
}
