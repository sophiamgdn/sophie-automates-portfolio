import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Older content often has "- item" bullets run together on one line. Turn those into real list items.
export function normalizeMarkdown(text: string) {
  return (text ?? '').split(/\n{2,}/).map((block) => {
    const b = block.trim();
    if (b.includes('\n')) return b;
    const re = /([.!?:;])\s+-\s+(?=[A-Za-z0-9(*])/g;
    const hits = b.match(re)?.length ?? 0;
    if (hits < 2 && !(hits >= 1 && b.startsWith('- '))) return b;
    const listed = b.replace(re, '$1\n- ');
    return b.startsWith('- ') ? listed : listed.replace('\n- ', '\n\n- ');
  }).join('\n\n');
}

const H = (Tag: 'h3' | 'h4') => function Heading({ node, ...props }: any) { return <Tag {...props} />; };

export default function Markdown({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`md ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: H('h3'), h2: H('h3'), h3: H('h3'), h4: H('h4'), h5: H('h4'), h6: H('h4'),
          a: ({ node, href, children }: any) => {
            const external = /^https?:\/\//.test(href ?? '');
            return <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}{external && <span className="sr-only"> (opens in a new tab)</span>}</a>;
          },
        }}
      >
        {normalizeMarkdown(text)}
      </ReactMarkdown>
    </div>
  );
}
