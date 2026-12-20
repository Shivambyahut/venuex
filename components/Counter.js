'use client';
import { useEffect, useRef, useState } from 'react';
export default function Counter({ to }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) return setV(to);
      let s = null;
      const step = t => { if (!s) s = t; const p = Math.min((t - s) / 1200, 1); setV(Math.round(to * p)); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v}+</b>;
}
