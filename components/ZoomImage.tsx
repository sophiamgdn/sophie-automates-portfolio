'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';

export default function ZoomImage({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState(false);
  return (
    <>
      <button type="button" className="zoom-trigger" aria-label={`Enlarge image: ${alt}`} onClick={() => { setActual(false); ref.current?.showModal(); }}>
        <Image src={src} alt={alt} width={width} height={height} unoptimized className="case-content-image" />
        <span className="zoom-hint" aria-hidden="true">Click to enlarge ⤢</span>
      </button>
      <dialog ref={ref} className="lightbox" aria-label={alt} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
        <div className="lightbox-bar">
          <span className="lightbox-title">{caption || alt}</span>
          <span className="lightbox-actions">
            <button type="button" onClick={() => setActual((a) => !a)}>{actual ? 'Fit to screen' : 'Actual size'}</button>
            <button type="button" onClick={() => ref.current?.close()}>Close</button>
          </span>
        </div>
        <div className={`lightbox-stage${actual ? ' is-actual' : ''}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} />
        </div>
      </dialog>
    </>
  );
}
