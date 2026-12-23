export default function CtaBand({ eyebrow, heading, body, label, href = '/contact' }: { eyebrow: string; heading: string; body?: string; label: string; href?: string }) {
  return (
    <section className="cta-band" aria-labelledby="cta-heading">
      <div className="cta-band-inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="cta-heading">{heading}</h2>
          {body && <p className="cta-body">{body}</p>}
        </div>
        <a href={href} className="cta-button">{label} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
