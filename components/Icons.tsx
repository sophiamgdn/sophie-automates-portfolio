const PATHS: Record<string, React.ReactNode> = {
  understand: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.4-4.4" /></>,
  map: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.2 7.2l7.6 3.6M8.2 16.8l7.6-3.6" /></>,
  build: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7.5 10l3 2-3 2M13 15h4" /></>,
  document: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
};
export default function Icon({ name }: { name: keyof typeof PATHS | string }) {
  return <svg className="icon" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[name]}</svg>;
}
