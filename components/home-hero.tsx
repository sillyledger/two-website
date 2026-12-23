"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";

const START = 0.535;
const MIN = 0.3;
const MAX = 0.7;

export function HomeHero() {
  const splitRef = useRef<HTMLDivElement>(null);
  const split = useRef(START);
  const grabOffset = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [canType, setCanType] = useState(false);

  // Starts as one doc, then the second one opens beside it.
  useEffect(() => {
    // Typing is mouse and trackpad only, so a tap on a phone never opens the keyboard.
    setCanType(window.matchMedia("(pointer: fine)").matches);
    const openTimer = setTimeout(() => setOpen(true), 900);
    const settleTimer = setTimeout(() => setSettled(true), 2200);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(settleTimer);
    };
  }, []);

  const resize = (value: number, handle: HTMLElement) => {
    split.current = Math.min(MAX, Math.max(MIN, value));
    splitRef.current?.style.setProperty("--hs-split", String(split.current));
    handle.setAttribute("aria-valuenow", String(Math.round(split.current * 100)));
  };

  const pointerAt = (e: PointerEvent) => {
    const box = splitRef.current!.getBoundingClientRect();
    return (e.clientX - box.left) / box.width;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    grabOffset.current = pointerAt(e) - split.current;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (grabOffset.current === null) return;
    resize(pointerAt(e) - grabOffset.current, e.currentTarget);
  };

  const endDrag = () => {
    grabOffset.current = null;
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    resize(split.current + (e.key === "ArrowLeft" ? -0.02 : 0.02), e.currentTarget);
  };

  const typing = canType
    ? { contentEditable: true, suppressContentEditableWarning: true, spellCheck: false, role: "textbox", "aria-multiline": true }
    : {};

  return (
    <section className="hm-wrap hs-hero">
      <h1 className="display">Two docs. One screen.</h1>
      <p className="hs-sub">
        A minimal writing app that runs in your browser. Your draft on one side, your notes on the other.
      </p>
      <div className="hs-actions">
        <a href="https://app.two.so/signup" className="hs-btn">Start writing free</a>
        <a href="https://app.two.so/signup?plan=founding" className="hs-link">Lifetime Pro for $99</a>
      </div>

      <div className={`hs-win${open ? "" : " hs-closed"}${settled ? "" : " hs-anim"}`}>
        <div className="hs-bar" aria-hidden="true">
          <span className="hs-tab on">Chapter three</span>
          <span className="hs-tab hs-tab2">Research: harbor towns</span>
          <span className="hs-flag">Split view on</span>
        </div>
        <div className="hs-split" ref={splitRef} style={{ "--hs-split": START } as CSSProperties}>
          <div className="hs-pane">
            <div className="hs-doc" aria-label="Chapter three" {...typing}>
              <p className="hs-title">Chapter three</p>
              <p>By the time the ferry came in, Ana had already decided not to tell anyone about the letter.</p>
              <p>The harbor smelled of diesel and oranges. Somewhere behind the fish market a radio was playing the same song it had played the summer her father left.</p>
            </div>
            <div className="hs-ln" style={{ width: "90%" }} />
            <div className="hs-ln" style={{ width: "82%" }} />
            <div className="hs-ln" style={{ width: "58%" }} />
          </div>
          <div className="hs-pane hs-alt">
            <div className="hs-doc" aria-label="Research: harbor towns" {...typing}>
              <p className="hs-title">Research: harbor towns</p>
              <p>Ferries run twice a day in winter. Fish market closes by noon. Most boats are painted blue and white.</p>
              <p>Old men play cards outside the customs house.</p>
            </div>
            <div className="hs-ln" style={{ width: "76%" }} />
            <div className="hs-ln" style={{ width: "88%" }} />
          </div>
          <div
            className="hs-seam"
            role="separator"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label="Resize the two docs"
            aria-valuemin={MIN * 100}
            aria-valuemax={MAX * 100}
            aria-valuenow={Math.round(START * 100)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
          />
        </div>
      </div>
    </section>
  );
}
