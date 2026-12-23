
import ZoomImage from '@/components/ZoomImage';
import RichBody from '@/components/RichBody';
import Markdown from '@/components/Markdown';

type CaseStudyBlock = {
  type: string;
  title?: string;
  body?: string;
  src?: string;
  alt?: string;
  caption?: string;
  images?: {
    src: string;
    alt?: string;
    caption?: string;
  }[];
  steps?: {
    label?: string;
    detail?: string;
    tool?: string;
  }[];
  before?: string;
  after?: string;
  items?: {
    value?: string;
    label?: string;
    detail?: string;
  }[];
  url?: string;
};

function getVideoEmbed(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (parsed.hostname === 'youtu.be') {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }

    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }

  return null;
}

export default function CaseStudyBlocks({
  blocks
}: {
  blocks: CaseStudyBlock[];
}) {
  if (!Array.isArray(blocks)) return null;

  return (
    <div className="case-blocks">
      {blocks.map((block, index) => {
        if (!block || typeof block !== 'object') return null;

        const id = `block-${index}`;

        switch (block.type) {
          case 'text':
            return (
              <section key={id} id={id} className="case-section">
                {block.title && <h2>{block.title}</h2>}
                {block.body && (
                  <div className="case-block-copy"><RichBody text={block.body} /></div>
                )}
              </section>
            );

          case 'image':
            return (
              <section key={id} id={id} className="case-block-image">
                {block.title && <h2>{block.title}</h2>}
                {block.src && (
                  <figure>
                    <ZoomImage src={block.src} alt={block.alt || block.title || 'Project image'} width={1600} height={1000} caption={block.caption} />
                    {block.caption && (
                      <figcaption>{block.caption}</figcaption>
                    )}
                  </figure>
                )}
              </section>
            );

          case 'gallery':
            return (
              <section key={id} id={id} className="case-block-gallery">
                {block.title && <h2>{block.title}</h2>}
                <div className="case-gallery-grid">
                  {(block.images || []).map((image, i) => (
                    <figure key={i}>
                      <ZoomImage src={image.src} alt={image.alt || 'Project gallery image'} width={1200} height={900} caption={image.caption} />
                      {image.caption && (
                        <figcaption>{image.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            );

          case 'workflow':
            return (
              <section key={id} id={id} className="case-block-workflow">
                {block.title && <h2>{block.title}</h2>}
                <div className="case-workflow-grid">
                  {(block.steps || []).map((step, i) => (
                    <div className="case-workflow-step" key={i}>
                      <span className="case-workflow-number">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {step.tool && (
                        <span className="case-workflow-tool">
                          {step.tool}
                        </span>
                      )}
                      <h3>{step.label}</h3>
                      {step.detail && <p>{step.detail}</p>}
                      {i < (block.steps || []).length - 1 && (
                        <span className="case-workflow-arrow">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'comparison':
            return (
              <section key={id} id={id} className="case-block-comparison">
                {block.title && <h2>{block.title}</h2>}
                <div className="case-comparison-grid">
                  <div>
                    <span className="case-block-label">Before</span>
                    <Markdown text={block.before || ''} />
                  </div>
                  <div>
                    <span className="case-block-label">After</span>
                    <Markdown text={block.after || ''} />
                  </div>
                </div>
              </section>
            );

          case 'metrics':
            return (
              <section key={id} id={id} className="case-block-metrics">
                {block.title && <h2>{block.title}</h2>}
                <div className="case-metrics-grid">
                  {(block.items || []).map((item, i) => (
                    <div className="case-metric" key={i}>
                      <strong>{item.value}</strong>
                      <h3>{item.label}</h3>
                      {item.detail && <p>{item.detail}</p>}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'video': {
            const embed = block.url
              ? getVideoEmbed(block.url)
              : null;

            return (
              <section key={id} id={id} className="case-block-video">
                {block.title && <h2>{block.title}</h2>}
                {embed && (
                  <div className="case-video-frame">
                    <iframe
                      src={embed}
                      title={block.title || 'Project demonstration'}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                {block.caption && <p>{block.caption}</p>}
              </section>
            );
          }

          case 'callout':
            return (
              <aside key={id} id={id} className="case-block-callout">
                {block.title && <h3>{block.title}</h3>}
                {block.body && <Markdown text={block.body} />}
              </aside>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
