import { TOOLS } from '@/lib/tools';
export default function ToolIcon({ id }: { id: string }) {
  const t = TOOLS[id]; if (!t) return null;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={t.path} fill={`#${t.hex}`} /></svg>;
}
