'use client';
import { motion } from 'framer-motion';
import { Reveal, StaggerReveal, fadeUp, staggerContainer } from './animations';
import { GroqIcon, CerebrasIcon, GeminiIcon } from './Icons';

const providers = [
  {
    name: 'Groq',
    model: 'openai/gpt-oss-120b',
    badge: 'FASTEST',
    color: '#f55036',
    icon: <GroqIcon size={24} />,
    desc: 'Ultra-low latency inference. Free tier available.',
    link: 'https://console.groq.com/keys',
  },
  {
    name: 'Cerebras',
    model: 'gpt-oss-120b',
    badge: 'HIGH THROUGHPUT',
    color: '#6366f1',
    icon: <CerebrasIcon size={24} />,
    desc: 'Wafer-scale compute for rapid, consistent reviews.',
    link: 'https://cloud.cerebras.ai/',
  },
  {
    name: 'Gemini',
    model: 'gemini-3.6-flash',
    badge: 'GOOGLE',
    color: '#4285f4',
    icon: <GeminiIcon size={24} />,
    desc: 'Google AI Studio. Large context window, free tier.',
    link: 'https://aistudio.google.com/app/apikey',
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Providers() {
  return (
    <section
      style={{
        padding: '7rem 2.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        borderBottom: '1px solid #1a1a1a',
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
          SUPPORTED PROVIDERS
        </p>
      </Reveal>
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
        <Reveal variants={fadeUp} delay={0.08}>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            YOUR KEYS.
            <br />
            YOUR CHOICE.
          </h2>
        </Reveal>
        <Reveal variants={fadeUp} delay={0.15}>
          <p
            style={{
              fontSize: '0.85rem',
              color: '#555',
              maxWidth: '380px',
              lineHeight: 1.7,
              textAlign: 'right',
            }}
          >
            Critiq tries Groq → Cerebras → Gemini in order. It advances only after a rate limit —
            bad credentials surface immediately.
          </p>
        </Reveal>
      </div>

      <StaggerReveal
        variants={staggerContainer}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}
      >
        {providers.map((p, i) => (
          <motion.a
            key={i}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariant}
            whileHover={{ y: -6, borderColor: '#2a2a2a' }}
            style={{
              textDecoration: 'none',
              border: '1px solid #1a1a1a',
              padding: '2.5rem',
              borderRadius: '4px',
              display: 'block',
              transition: 'background 0.2s',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <span
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.12em',
                  fontWeight: 700,
                  color: p.color,
                  border: `1px solid ${p.color}33`,
                  padding: '0.2rem 0.6rem',
                  borderRadius: '100px',
                }}
              >
                {p.badge}
              </span>
              <motion.span
                whileHover={{ x: 3, y: -3 }}
                style={{ fontSize: '0.75rem', color: '#333', display: 'inline-block' }}
              >
                ↗
              </motion.span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>{p.icon}</div>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  color: '#f0ede6',
                }}
              >
                {p.name}
              </h3>
            </div>
            <code
              style={{
                fontSize: '0.72rem',
                color: '#444',
                display: 'block',
                marginBottom: '1rem',
                fontFamily: 'monospace',
              }}
            >
              {p.model}
            </code>
            <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.65 }}>{p.desc}</p>
          </motion.a>
        ))}
      </StaggerReveal>
    </section>
  );
}
