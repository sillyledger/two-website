"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { title: "Capture it in Ideas", text: "One line is enough. Give it a status and come back later." },
  { title: "Work it out on a Canvas", text: "Pin docs and notes, add colors and shapes, draw the connections." },
  { title: "Turn it into a Doc", text: "One click. The doc and its idea stay linked." },
  { title: "Write it side by side", text: "Keep your notes open next to the draft." },
];

export function HomeJourney() {
  const winRef = useRef<HTMLDivElement>(null);
  const stopRef = useRef<() => void>(() => {});
  const [step, setStep] = useState(1);

  // Plays once when the window scrolls into view. Any click stops it.
  useEffect(() => {
    const win = winRef.current;
    if (!win || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let current = 1;
        timer = setInterval(() => {
          current += 1;
          setStep(current);
          if (current === STEPS.length) clearInterval(timer);
        }, 2800);
      },
      { threshold: 0.6 }
    );
    observer.observe(win);
    stopRef.current = () => {
      observer.disconnect();
      clearInterval(timer);
    };
    return () => stopRef.current();
  }, []);

  const pick = (n: number) => {
    stopRef.current();
    setStep(n);
  };

  return (
    <section className="hm-wrap jr-section">
      <h2 className="display">From rough idea to finished doc.</h2>
      <p className="jr-sub">Docs are for finished thinking. Studio is for the unfinished kind.</p>

      <div className={`jr-win jr-s${step}`} ref={winRef} aria-hidden="true">
        <div className="jr-bar">
          <span className="jr-t1">Ideas</span>
          <span className="jr-t2">Harbor canvas</span>
          <span className="jr-t3">Harbor photo essay</span>
          <span className="jr-t4">Harbor notes</span>
          <span className="jr-flag">Split view on</span>
        </div>
        <div className="jr-stage">
          <div className="jr-layer jr-ideas">
            <div className="jr-row"><i style={{ background: "#6ec39a" }} />Why I write without AI<span>Published</span></div>
            <div className="jr-row" />
            <div className="jr-row"><i style={{ background: "#e0a44d" }} />Episode 12<span>In progress</span></div>
            <div className="jr-row"><i style={{ background: "#5a5a64" }} />A week without my phone<span>Not started</span></div>
          </div>
          <div className="jr-layer jr-canvas">
            <svg width="100%" height="100%">
              <line x1="24%" y1="24%" x2="50%" y2="50%" />
              <line x1="77%" y1="27%" x2="50%" y2="50%" />
              <line x1="29%" y1="79%" x2="50%" y2="50%" />
              <line x1="74%" y1="77%" x2="50%" y2="50%" />
            </svg>
            <span style={{ left: "24%", top: "24%" }}>First boat, 05:40</span>
            <span className="jr-shape" style={{ left: "77%", top: "27%" }}>Calm</span>
            <span className="jr-swatch" style={{ left: "29%", top: "79%" }} />
            <span className="jr-last" style={{ top: "77%" }}>Ask the harbor master</span>
          </div>
          <div className="jr-layer jr-notes">
            <p className="jr-nt">Harbor notes</p>
            <p>First boat leaves at 05:40.</p>
            <p>Keep the light quiet. No flash.</p>
            <p>Ask the harbor master about the old pier.</p>
            <div className="hs-ln" style={{ width: "72%" }} />
          </div>
          <div className="jr-card">
            <i className="jr-dot" />
            <b>Harbor photo essay</b>
            <span className="jr-turn">Turn into Doc</span>
            <div className="jr-text">
              <p>The first ferry leaves before the bakery opens. I took the same seat every morning for a week, on the left, where the salt has eaten the varnish.</p>
              <p>Nobody talks until the engine starts.</p>
              <div className="hs-ln" style={{ width: "88%" }} />
              <div className="hs-ln" style={{ width: "64%" }} />
            </div>
          </div>
          <div className="jr-seam" />
        </div>
      </div>

      <div className="jr-steps">
        {STEPS.map((s, i) => (
          <button key={s.title} type="button" className={step === i + 1 ? "on" : undefined} aria-pressed={step === i + 1} onClick={() => pick(i + 1)}>
            <b>{s.title}</b>
            <span>{s.text}</span>
          </button>
        ))}
      </div>
      <p className="jr-more"><a href="/product/features/studio" className="hs-link">Explore Studio</a></p>
    </section>
  );
}
