'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import slides from '@/content/teaching-slides.json';
const chapters = [
  { number: 13, label: 'Course overview' },
  { number: 15, label: 'Clients & servers' },
  { number: 18, label: 'How they communicate' },
  { number: 30, label: 'Example requests' },
  { number: 42, label: 'Responses' },
  { number: 48, label: 'Putting it together' },
  { number: 60, label: 'Before the demo' },
];
export function LectureViewer() {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState('');
  const viewer = useRef<HTMLDivElement>(null);
  const slide = slides[index];
  function step(amount: number) { setIndex(i => Math.max(0, Math.min(slides.length - 1, i + amount))); }
  async function expand() {
    try { await viewer.current?.requestFullscreen(); }
    catch { setMessage('Full screen is unavailable here. Open the current slide at full size using the link below.'); }
  }
  return <section className="lecture-section" aria-labelledby="lecture-heading">
    <h2 id="lecture-heading">Step into the classroom</h2>
    <p>Explore an excerpt from our first lecture: how an app talks to its server. Use the arrows to follow along, or jump to a topic.</p>
    <div ref={viewer} className="lecture-viewer" role="region" aria-label="Backend lecture slides" tabIndex={0} onKeyDown={event => {
      if (event.target instanceof HTMLSelectElement || event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
      if (event.key === 'Home') { event.preventDefault(); setIndex(0); }
      if (event.key === 'End') { event.preventDefault(); setIndex(slides.length - 1); }
    }}>
      <div className="lecture-toolbar"><label>Jump to a topic <select value={String([...chapters].reverse().find(c=>slide.number>=c.number)?.number ?? 13)} onChange={event=>setIndex(Number(event.target.value)-13)}>{chapters.map(c=><option key={c.number} value={c.number}>{c.label}</option>)}</select></label><button type="button" onClick={expand}>Full screen ↗</button></div>
      <div className="lecture-slide"><Image key={slide.number} src={slide.src} alt={`Lecture slide ${slide.number}: ${slide.text}`} width={1600} height={900} unoptimized loading="eager" /></div>
      <div className="lecture-controls"><button type="button" disabled={index===0} onClick={()=>step(-1)} aria-label="Previous slide">← Previous</button><p aria-live="polite" aria-atomic="true">{index+1} / {slides.length}<span>Lecture slide {slide.number}</span></p><button type="button" disabled={index===slides.length-1} onClick={()=>step(1)} aria-label="Next slide">Next →</button></div>
    </div>
    {message && <p role="status">{message}</p>}
    <p className="lecture-caption">Lecture 1 · slides 13–67. <a href={slide.src} target="_blank" rel="noopener noreferrer">Open current slide at full size ↗</a></p>
  </section>;
}
