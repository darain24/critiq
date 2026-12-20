'use client';
import { motion } from 'framer-motion';
import { Reveal, StaggerReveal, fadeUp, staggerContainer } from './animations';

const features = [
  {
    icon: '🐛',
    label: 'BUG DETECTION',
    desc: 'Finds logic errors, null dereferences, off-by-one mistakes, and common runtime pitfalls in your diffs before they hit production.',
  },
  {
    icon: '🔒',
    label: 'SECURITY SCAN',
    desc: 'Flags injection risks, exposed secrets, insecure defaults, and authentication gaps — directly on the lines that introduced them.',
  },
  {
    icon: '⚡',
    label: 'PERFORMANCE',
    desc: 'Spots inefficient loops, unnecessary re-renders, expensive operations in hot paths, and memory allocation issues.',
  },
  {
    icon: '✦',
    label: 'STYLE & QUALITY',
    desc: 'Enforces readability: naming, dead code, complexity, documentation gaps, and consistency with the rest of your codebase.',
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Features() {
  return (
    <section
      id="features"
      style={{
        padding: '7rem 2.5rem',
        borderBottom: '1px solid #1a1a1a',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <Reveal variants={fadeUp}>
        <p
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            color: '#c8f135',
            marginBottom: '1rem',
            fontWeight: 600,
          }}
        >
          WHAT CRITIQ REVIEWS
        </p>
      </Reveal>

      <Reveal variants={fadeUp} delay={0.08}>
        <h2
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            lineHeight: 1,
            marginBottom: '5rem',
            maxWidth: '700px',
          }}
        >
          FOUR LENSES.
          <br />
          ONE REVIEW.
        </h2>
      </Reveal>

      <StaggerReveal
        variants={staggerContainer}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0',
          border: '1px solid #1a1a1a',
        }}
      >
        {features.map((f, i) => (
          <motion.div
            key={i}
            variants={cardVariant}
            whileHover={{ background: '#0f0f0f' }}
            style={{
              padding: '2.5rem',
              borderRight: i < features.length - 1 ? '1px solid #1a1a1a' : 'none',
              position: 'relative',
              cursor: 'default',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                fontSize: '0.7rem',
                color: '#333',
                fontWeight: 700,
                letterSpacing: '0.1em',
              }}
            >
              0{i + 1}
            </span>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
              style={{ fontSize: '1.8rem', marginBottom: '1.25rem' }}
            >
              {f.icon}
            </motion.div>
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#c8f135',
                marginBottom: '1rem',
              }}
            >
              {f.label}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7 }}>{f.desc}</p>
          </motion.div>
        ))}
      </StaggerReveal>
    </section>
  );
}
