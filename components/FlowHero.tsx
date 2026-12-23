'use client';
import { useEffect, useState } from 'react';

const STEPS = [
  { app: 'Gmail', event: 'A new inquiry arrives', detail: 'The trigger. An email lands in the inbox and the workflow starts on its own, with nobody copying anything over.' },
  { app: 'AI step', event: 'It is read and summarised', detail: 'AI condenses the message into a short summary and tidies the fields, so a person has less to read and more to decide.' },
  { app: 'Google Sheets', event: 'A lead record is created', detail: 'The details are written to a structured row, giving one place to see every lead instead of a scattered inbox.' },
  { app: 'Asana', event: 'A task and follow-up are set', detail: 'A task is created and a follow-up is scheduled, with a stop condition so nothing is sent once the lead replies.' },
];

export default function FlowHero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2800);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <section className="flow" aria-label="Interactive example of a connected workflow">
      <div className="flow-head">
        <span className="mono">workflow / lead-intake</span>
        <button type="button" className="flow-toggle" onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      <ol className="flow-steps">
        {STEPS.map((s, i) => (
          <li key={s.app} className={`flow-step ${i === active ? 'is-active' : i < active ? 'is-done' : ''}`}>
            <button type="button" aria-pressed={i === active} onClick={() => { setActive(i); setPlaying(false); }}>
              <span className="flow-app">{String(i + 1).padStart(2, '0')} {s.app}</span>
              <span className="flow-event">{s.event}</span>
            </button>
          </li>))}
      </ol>
      <div className="flow-bar" aria-hidden="true"><span style={{ width: `${((active + 1) / STEPS.length) * 100}%` }} /></div>
      <p className="flow-detail" aria-live="polite">{STEPS[active].detail}</p>
      <p className="flow-note">An illustrative flow, based on my Lead Inbox Tracker and AS Digital Studio projects. Tap a step to explore.</p>
    </section>
  );
}
