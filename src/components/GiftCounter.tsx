import { useEffect, useRef, useState } from "react";
import { GOALS } from "../config";

type GiftCounterProps = {
  sold: number;
  animate?: boolean;
  animateNumber?: boolean;
};

export default function GiftCounter({ sold, animate = true, animateNumber = false }: GiftCounterProps) {
  const safeSold = Math.max(0, sold);
  const [displaySold, setDisplaySold] = useState(safeSold);
  const prevSoldRef = useRef(safeSold);

  useEffect(() => {
    if (!animateNumber) {
      setDisplaySold(safeSold);
      prevSoldRef.current = safeSold;
      return;
    }
    const from = prevSoldRef.current;
    const to = safeSold;
    prevSoldRef.current = safeSold;
    if (from === to) {
      setDisplaySold(to);
      return;
    }
    const duration = 1000;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplaySold(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [safeSold, animateNumber]);

  const gifts = Math.min(GOALS.giftsTarget, Math.floor((safeSold * GOALS.giftsTarget) / GOALS.calendarsTarget));
  const percent = Math.min(100, (safeSold / GOALS.calendarsTarget) * 100);
  const shownSold = animateNumber ? displaySold : safeSold;

  return (
    <div className="gift-counter">
      <p className="gift-counter-main">
        <strong className="gift-counter-main-number">{shownSold}</strong>
        <span className="gift-counter-main-sep"> / {GOALS.calendarsTarget}</span>
        <span className="gift-counter-main-label"> calendriers vendus</span>
      </p>
      <p className="gift-counter-sub">
        soit <strong>{gifts}</strong> / {GOALS.giftsTarget} cadeaux financés
      </p>
      <div
        className="gift-counter-track"
        role="progressbar"
        aria-label="Progression des calendriers vendus"
        aria-valuenow={safeSold}
        aria-valuemin={0}
        aria-valuemax={GOALS.calendarsTarget}
      >
        <div
          className={`gift-counter-fill${animate ? " is-animated" : ""}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
