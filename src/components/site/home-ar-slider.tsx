"use client";
/* HOME-AR-001 v4 (11 Dec 2026): Arabic home hero slider. Text overlaid on the image, fully automatic crossfade (no visible controls).
   Pause on hover / focus / touch, swipe + arrow keys still work (invisible), static first slide with prefers-reduced-motion. */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HERO_SLIDES, type SlideCta } from "@/lib/home-ar-slider-content";

const INTERVAL_MS = 6000;
const SIZES = "100vw";

function srcSet(base: string) {
  return base + "-640.webp 640w, " + base + "-960.webp 960w, " + base + "-1600.webp 1600w";
}

function SlideCtaLink({ cta, primary, waHref }: { cta: SlideCta; primary: boolean; waHref: string }) {
  const cls = "hm26-sbtn " + (primary ? "hm26-sbtn--primary" : "hm26-sbtn--ghost");
  if (cta.whatsapp) {
    return (
      <a href={waHref} className={cls} target="_blank" rel="noopener noreferrer">
        {cta.label}
      </a>
    );
  }
  if (cta.external) {
    return (
      <a href={cta.href} className={cls} target="_blank" rel="noopener noreferrer">
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href ?? "/"} className={cls}>
      {cta.label}
    </Link>
  );
}

export function HomeArHeroSlider({ waHref }: { waHref: string }) {
  const n = HERO_SLIDES.length;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduced(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  const go = (to: number) =>
    setI((cur) => {
      const t = (to + n) % n;
      if (t !== cur) setPrev(cur);
      return t;
    });
  const next = () => go(i + 1);
  const back = () => go(i - 1);

  // Warm the NEXT slide image shortly after the current one is shown (slides 2-5 stay loading="lazy" in the markup).
  useEffect(() => {
    const nx = HERO_SLIDES[(i + 1) % n].img;
    const t = window.setTimeout(() => {
      const im = new window.Image();
      im.sizes = SIZES;
      im.srcset = srcSet(nx.base);
      im.src = nx.base + "-960.webp";
    }, 1200);
    return () => window.clearTimeout(t);
  }, [i, n]);

  useEffect(() => {
    if (reduced || hold) return;
    const t = window.setInterval(() => go(i + 1), INTERVAL_MS);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, hold, i]);

  return (
    <section
      id="hero"
      className="hm26-slider"
      aria-roledescription="carousel"
      aria-label="الخدمات الرئيسية"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onKeyDown={(e) => {
        // RTL: the next slide is to the left. Invisible keyboard support only.
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          next();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          back();
        }
      }}
      onTouchStart={(e) => {
        setHold(true);
        const t = e.touches[0];
        touch.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        setHold(false);
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - s.x;
        const dy = t.clientY - s.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) next();
          else back();
        }
      }}
      onTouchCancel={() => {
        setHold(false);
        touch.current = null;
      }}
    >
      <div className="hm26-slides" aria-live={reduced || hold ? "polite" : "off"}>
        {HERO_SLIDES.map((s, k) => {
          const active = k === i;
          const leaving = !active && k === prev;
          const Title = k === 0 ? "h1" : "h2";
          return (
            <div
              key={s.id}
              className={"hm26-slide" + (active ? " is-active" : "") + (leaving ? " is-leaving" : "")}
              role="group"
              aria-roledescription="slide"
              aria-label={(k + 1) + " من " + n}
              aria-hidden={active ? undefined : true}
              style={{ "--pos-d": s.img.posD, "--pos-m": s.img.posM } as React.CSSProperties}
            >
              <div className="hm26-slide-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img.base + "-1600.webp"}
                  srcSet={srcSet(s.img.base)}
                  sizes={SIZES}
                  width={1600}
                  height={900}
                  alt={s.img.alt}
                  loading={k === 0 ? "eager" : "lazy"}
                  fetchPriority={k === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </div>
              <div className="hm26-slide-shade" aria-hidden="true" />
              <div className="hm26-slide-text">
                <Title className="hm26-slide-title">{s.title}</Title>
                <p className="hm26-slide-desc">{s.desc}</p>
                <div className="hm26-slide-ctas">
                  {s.ctas.map((c, j) => (
                    <SlideCtaLink key={c.label} cta={c} primary={j === 0} waHref={waHref} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
