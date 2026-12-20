'use client';
import { motion } from 'framer-motion';
import { Reveal, StaggerReveal, fadeUp, staggerContainer } from './animations';
import { GitHubIcon, VSCodeIcon, NpmIcon, ClaudeIcon } from './Icons';

const cardVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function CTA() {
  return (
    <section
      style={{
        padding: '9rem 2.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '5rem',
        alignItems: 'center',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      {/* Left */}
      <div>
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
            GET STARTED TODAY
          </p>
        </Reveal>
        <Reveal variants={fadeUp} delay={0.08}>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              lineHeight: 0.95,
              marginBottom: '2rem',
            }}
          >
            START
            <br />
            REVIEWING
            <br />
            <span style={{ color: '#c8f135' }}>CODE.</span>
          </h2>
        </Reveal>
        <Reveal variants={fadeUp} delay={0.15}>
          <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.8, maxWidth: '420px' }}>
            No account. No credit card. No hosted backend. Just bring a free API key and start
            catching bugs in minutes.
          </p>
        </Reveal>
      </div>

      {/* Right — card grid */}
      <StaggerReveal
        variants={staggerContainer}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
      >
        {[
          {
            label: 'GitHub Action',
            href: 'https://github.com/marketplace/actions/critiq-ai-code-review',
            icon: <GitHubIcon size={24} color="#f0ede6" />,
            sub: 'darain24/critiq@v1',
          },
          {
            label: 'VS Code',
            href: 'https://marketplace.visualstudio.com/items?itemName=darain24.ai-code-review-vscode',
            icon: <VSCodeIcon size={24} />,
            sub: 'darain24.ai-code-review-vscode',
          },
          {
            label: 'npm Core',
            href: 'https://www.npmjs.com/package/@critiq-dev/review-core',
            icon: <NpmIcon size={24} />,
            sub: '@critiq-dev/review-core',
          },
          {
            label: 'MCP Server',
            href: 'https://www.npmjs.com/package/@critiq-dev/review-mcp-server',
            icon: <ClaudeIcon size={24} />,
            sub: '@critiq-dev/review-mcp-server',
          },
        ].map((item, i) => (
          <motion.a
            key={i}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariant}
            whileHover={{ y: -5, borderColor: '#c8f135' }}
            whileTap={{ scale: 0.97 }}
            style={{
              textDecoration: 'none',
              border: '1px solid #1a1a1a',
              padding: '1.75rem 1.5rem',
              borderRadius: '4px',
              display: 'block',
              transition: 'background 0.2s',
            }}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.08 + 0.2 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                height: '30px',
                marginBottom: '0.75rem',
              }}
            >
              {item.icon}
            </motion.div>
            <p
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#f0ede6',
                marginBottom: '0.3rem',
              }}
            >
              {item.label}
            </p>
            <p style={{ fontSize: '0.68rem', color: '#333', fontFamily: 'monospace' }}>
              {item.sub}
            </p>
          </motion.a>
        ))}
      </StaggerReveal>
    </section>
  );
}
