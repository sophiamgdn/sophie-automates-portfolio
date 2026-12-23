import Markdown, { normalizeMarkdown } from '@/components/Markdown';

const isChipLine = (b: string) => !b.includes('\n') && b.includes('\u2192') && b.length < 240 && !/[.!?]\s/.test(b) && !/^([-*>#]|\d+\.)\s/.test(b);

export default function RichBody({ text }: { text: string }) {
  const blocks = normalizeMarkdown(text ?? '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const out: React.ReactNode[] = [];
  let buf: string[] = [];
  const flush = () => { if (buf.length) { out.push(<Markdown key={`m${out.length}`} text={buf.join('\n\n')} />); buf = []; } };
  blocks.forEach((b) => {
    if (isChipLine(b)) { flush(); out.push(<ol key={`c${out.length}`} className="flow-chips" aria-label="Workflow">{b.split('\u2192').map((n, j) => <li key={j}>{n.trim()}</li>)}</ol>); }
    else buf.push(b);
  });
  flush();
  return <>{out}</>;
}
