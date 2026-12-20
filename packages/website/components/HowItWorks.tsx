'use client';
import { motion } from 'framer-motion';
import { Reveal, fadeUp } from './animations';

const steps = [
  {
    num: '1',
    title: 'INSTALL',
    sub: 'Pick your surface',
    desc: 'Add the VS Code extension, drop one workflow file into your repo, or point your MCP client at the server. No account, no signup.',
  },
  {
    num: '2',
    title: 'ADD KEYS',
    sub: 'Bring your own provider',
    desc: 'Paste a Groq, Cerebras, or Gemini key. Keys stay on your machine — in SecretStorage for VS Code, in repo secrets for Actions, in env vars for MCP.',
  },
  {
    num: '3',
    title: 'OPEN A PR',
    sub: 'Or just save a file',
    desc: 'On every pull request, Critiq posts inline comments on the diff lines that need attention. In VS Code, findings appear as diagnostics instantly.',
  },
  {
    num: '4',
    title: 'GET REVIEW',
    sub: 'Actionable, not noisy',
    desc: 'One severity summary plus line-level findings with one-click fixes where available. Filter by category and minimum severity to suit your workflow.',
  },
];

const numberVariant = {
  hidden: { opacity: 0, y: 60, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.12,
    },
  }),
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.12,
    },
  }),
};

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: '7rem 2.5rem',
        background: '#0d0d0d',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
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
            HOW IT WORKS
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
            }}
          >
            FOUR STEPS
            <br />
            TO BETTER CODE.
          </h2>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
          {steps.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: '-60px' }}
              style={{
                borderLeft: i === 0 ? '1px solid #1a1a1a' : 'none',
                borderRight: '1px solid #1a1a1a',
                borderTop: '1px solid #1a1a1a',
                borderBottom: '1px solid #1a1a1a',
                padding: '2rem',
              }}
            >
              {/* Giant number with its own animation */}
              <motion.div
                custom={i}
                variants={numberVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                style={{
                  fontFamily: "'Roboto', sans-serif",
                  fontSize: 'clamp(5rem, 10vw, 8rem)',
                  fontWeight: 900,
                  color: '#c8f135',
                  lineHeight: 1,
                  marginBottom: '1rem',
                  letterSpacing: '-0.04em',
                }}
              >
                {s.num}
              </motion.div>
              <p
                style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '0.4rem',
                  color: '#f0ede6',
                }}
              >
                {s.title}
              </p>
              <p
                style={{
                  fontSize: '0.75rem',
                  color: '#c8f135',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}
              >
                {s.sub}
              </p>
              <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.75 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
