'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal, fadeUp } from './animations';

const stats = [
  { value: 3, suffix: '', label: 'AI PROVIDERS', sub: 'Groq · Cerebras · Gemini' },
  { value: 4, suffix: '', label: 'REVIEW LENSES', sub: 'Bug · Security · Style · Perf' },
  { value: 100, suffix: '%', label: 'FREE', sub: 'Open source, MIT license' },
  { value: 0, suffix: '', label: 'DATA SHARED', sub: 'Your keys, your machine' },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });

  useEffect(() => {
    if (!inView || to === 0) {
      const reset = setTimeout(() => setCount(0), 0);
      return () => clearTimeout(reset);
    }
    let start = 0;
    const duration = 1200;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      style={{
        padding: '7rem 2.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '4rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <Reveal variants={fadeUp}>
          <p
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              color: '#c8f135',
              fontWeight: 600,
            }}
          >
            BY THE NUMBERS
          </p>
        </Reveal>
        <Reveal variants={fadeUp} delay={0.1}>
          <p
            style={{
              fontSize: '0.85rem',
              color: '#555',
              maxWidth: '400px',
              textAlign: 'right',
              lineHeight: 1.6,
            }}
          >
            No hosted backend means no cost scaling. No data leaving your machine means no privacy
            risk.
          </p>
        </Reveal>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              delay: i * 0.1,
            }}
            style={{
              padding: '3rem 2rem',
              borderLeft: '1px solid #1a1a1a',
              borderRight: i === stats.length - 1 ? '1px solid #1a1a1a' : 'none',
              borderTop: '1px solid #1a1a1a',
              borderBottom: '1px solid #1a1a1a',
            }}
          >
            <div
              style={{
                fontFamily: "'Roboto', sans-serif",
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: '#f0ede6',
                marginBottom: '0.75rem',
              }}
            >
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <div
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#888',
                marginBottom: '0.4rem',
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#444', letterSpacing: '0.04em' }}>
              {s.sub}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
