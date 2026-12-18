'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { SceneImage } from './SceneImage';
export function Storefront() {
  const router = useRouter();
  const [entering, setEntering] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { router.prefetch('/bakery'); router.prefetch('/about'); return () => { if (timer.current) clearTimeout(timer.current); }; }, [router]);
  function enter(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (entering) return;
    setEntering(true);
    const destination = event.currentTarget.getAttribute('href') || '/bakery';
    timer.current = setTimeout(() => router.push(destination), 720);
  }
  return <main id="main" className="storefront-page">
    <div className={`scene-window storefront-scene ${entering ? 'is-entering' : ''}`}>
      <SceneImage scene="storefront" priority alt="A simply illustrated French bakery with a peach striped awning, sage doors, two pastry windows and one olive tree." />
      <div className="awning-title">Lauren's Bakery</div>
      <Link href="/bakery" onClick={enter} className="door-hotspot" aria-label="Open the bakery door and step inside">
        <span className="object-label">Come on in →</span>
      </Link>
      <h1 className="sr-only">Lauren’s Bakery — Lauren Ah-Hot’s portfolio</h1>
      <p className="door-tagline">Thoughtful software, made with care.</p>
      <div className="scene-fade" aria-hidden="true" />
    </div>
    <section className="storefront-welcome" aria-label="Meet Lauren"><p>Hi, I’m Lauren! I’m a Cornell computer science student and incoming software engineer at Rippling. This little bakery is my personal portfolio.</p><div className="welcome-actions"><Link href="/bakery" onClick={enter} className="enter-bakery-link">{entering ? 'Opening the door…' : 'Enter bakery'} <span aria-hidden="true">→</span></Link><Link href="/about" onClick={enter} className="meet-lauren-link">Meet Lauren <span aria-hidden="true">→</span></Link></div></section>
    <span className="sr-only" role="status">{entering ? 'Entering the bakery' : ''}</span>
  </main>;
}
