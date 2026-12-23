'use client';
import { useRef, useState } from 'react';
import Markdown from '@/components/Markdown';

export default function MarkdownField({ label, value = '', onChange, placeholder, rows = 7 }: { label: string; value?: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [tab, setTab] = useState<'write' | 'preview'>('write');

  function edit(fn: (sel: string, before: string, after: string) => { text: string; from: number; to: number }) {
    const el = ref.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const r = fn(value.slice(s, e), value.slice(0, s), value.slice(e));
    onChange(r.text);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(r.from, r.to); });
  }
  const wrap = (a: string, b: string, ph: string) => () => edit((sel, before, after) => { const m = sel || ph; return { text: before + a + m + b + after, from: before.length + a.length, to: before.length + a.length + m.length }; });
  const lines = (fmt: (l: string, i: number) => string) => () => edit((sel, before, after) => {
    const start = before.lastIndexOf('\n') + 1;
    const block = before.slice(start) + (sel || 'List item');
    const done = block.split('\n').map(fmt).join('\n');
    return { text: before.slice(0, start) + done + after, from: start, to: start + done.length };
  });
  const link = () => edit((sel, before, after) => { const t = sel || 'link text'; const ins = `[${t}](https://)`; const from = before.length + t.length + 3; return { text: before + ins + after, from, to: from + 8 }; });

  const tools: [string, string, () => void][] = [
    ['B', 'Bold', wrap('**', '**', 'bold text')], ['I', 'Italic', wrap('*', '*', 'italic text')], ['Link', 'Insert link', link],
    ['• List', 'Bulleted list', lines((l) => '- ' + l.replace(/^(-|\d+\.)\s+/, ''))],
    ['1. List', 'Numbered list', lines((l, i) => `${i + 1}. ` + l.replace(/^(-|\d+\.)\s+/, ''))],
    ['H', 'Heading', lines((l) => '### ' + l.replace(/^#+\s+/, ''))], ['“ ”', 'Quote', lines((l) => '> ' + l.replace(/^>\s+/, ''))],
  ];
  return (
    <div className="mdf">
      <div className="mdf-head">
        <span className="mdf-label">{label}</span>
        <div role="tablist" aria-label={`${label} view`} className="mdf-tabs">
          {(['write', 'preview'] as const).map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t === 'write' ? 'Write' : 'Preview'}</button>)}
        </div>
      </div>
      {tab === 'write' ? (
        <>
          <div className="mdf-toolbar" role="toolbar" aria-label="Formatting">
            {tools.map(([t, name, fn]) => <button key={name} type="button" onClick={fn} aria-label={name} title={name}>{t}</button>)}
          </div>
          <textarea ref={ref} className="mdf-area" rows={rows} value={value} placeholder={placeholder} aria-label={label} onChange={(e) => onChange(e.target.value)} />
          <p className="mdf-hint">Supports **bold**, *italic*, [links](https://), lists, ### headings and &gt; quotes.</p>
        </>
      ) : (
        <div className="mdf-preview">{value.trim() ? <Markdown text={value} /> : <p className="text-muted">Nothing to preview yet.</p>}</div>
      )}
    </div>
  );
}
