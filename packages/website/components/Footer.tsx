'use client';
import { useRef, useSyncExternalStore } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { GitHubIcon, TwitterIcon, LinkedInIcon, MailIcon } from './Icons';

const subscribe = () => () => {};
const getYearSnapshot = () => new Date().getFullYear();
const getServerYearSnapshot = () => 2026;

export default function Footer() {
  const year = useSyncExternalStore(subscribe, getYearSnapshot, getServerYearSnapshot);

  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-100px' });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const hoverStyle = { color: '#f0ede6' as const };
  const normalStyle = { color: '#555' as const };

  const footerColumns = [
    {
      heading: 'PRODUCT',
      links: [
        {
          label: 'GitHub Action (Marketplace)',
          href: 'https://github.com/marketplace/actions/critiq-ai-code-review',
        },
        {
          label: 'VS Code Extension',
          href: 'https://marketplace.visualstudio.com/items?itemName=darain24.ai-code-review-vscode',
        },
        {
          label: 'MCP Server',
          href: 'https://www.npmjs.com/package/@critiq-dev/review-mcp-server',
        },
        { label: 'npm Core Engine', href: 'https://www.npmjs.com/package/@critiq-dev/review-core' },
      ],
    },
    {
      heading: 'PROVIDERS',
      links: [
        { label: 'Groq Cloud', href: 'https://console.groq.com/keys' },
        { label: 'Cerebras Cloud', href: 'https://cloud.cerebras.ai/' },
        { label: 'Google AI Studio (Gemini)', href: 'https://aistudio.google.com/app/apikey' },
      ],
    },
    {
      heading: 'RESOURCES',
      links: [
        { label: 'Source Repository', href: 'https://github.com/darain24/critiq' },
        { label: 'Documentation', href: 'https://github.com/darain24/critiq#readme' },
        {
          label: 'Architecture Decisions',
          href: 'https://github.com/darain24/critiq/blob/main/DECISIONS.md',
        },
        { label: 'Issues & Feedback', href: 'https://github.com/darain24/critiq/issues' },
      ],
    },
    {
      heading: 'CREATOR',
      custom: (
        <div>
          <p
            style={{
              fontSize: '0.95rem',
              fontWeight: 800,
              color: '#f0ede6',
              marginBottom: '0.4rem',
              letterSpacing: '0.02em',
            }}
          >
            Syed Darain Qamar
          </p>
          <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '1rem', lineHeight: 1.5 }}>
            Creator of Critiq · AI & Full-Stack Developer
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {[
              {
                label: 'GitHub',
                href: 'https://github.com/darain24',
                icon: <GitHubIcon size={14} color="currentColor" />,
              },
              {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/darain24',
                icon: <LinkedInIcon size={14} color="currentColor" />,
              },
              {
                label: 'X / Twitter',
                href: 'https://x.com/darain24',
                icon: <TwitterIcon size={14} color="currentColor" />,
              },
              {
                label: 'Email',
                href: 'mailto:darainqamar10@gmail.com',
                icon: <MailIcon size={14} color="currentColor" />,
              },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={normalStyle}
                whileHover={hoverStyle}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                  ...normalStyle,
                  transition: 'color 0.2s',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', opacity: 0.85 }}>
                  {social.icon}
                </span>
                <span>{social.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <footer style={{ overflow: 'hidden' }}>
      {/* Giant brand word with parallax scale */}
      <div
        ref={ref}
        style={{
          borderTop: '1px solid #1a1a1a',
          borderBottom: '1px solid #1a1a1a',
          padding: '3rem 2.5rem 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <motion.h2
          style={{
            fontFamily: "'Roboto', sans-serif",
            fontSize: 'clamp(8rem, 25vw, 22rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 0.85,
            textTransform: 'uppercase',
            color: '#c8f135',
            userSelect: 'none',
            marginBottom: '-0.1em',
            scale,
            opacity,
          }}
        >
          CRITIQ
        </motion.h2>
      </div>

      {/* Links & Creator row — staggered fade in */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        style={{
          padding: '3rem 2.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          borderBottom: '1px solid #1a1a1a',
        }}
      >
        {footerColumns.map((col, ci) => (
          <div key={ci}>
            <p
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.14em',
                color: '#c8f135',
                marginBottom: '1.2rem',
                fontWeight: 700,
              }}
            >
              {col.heading}
            </p>
            {col.custom
              ? col.custom
              : col.links?.map((l) => (
                  <p key={l.label} style={{ marginBottom: '0.6rem' }}>
                    <motion.a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={normalStyle}
                      whileHover={hoverStyle}
                      style={{ fontSize: '0.82rem', textDecoration: 'none', ...normalStyle }}
                    >
                      {l.label}
                    </motion.a>
                  </p>
                ))}
          </div>
        ))}
      </motion.div>

      {/* Bottom bar */}
      <div
        style={{
          padding: '1.5rem 2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span style={{ fontSize: '0.75rem', color: '#444', letterSpacing: '0.06em' }}>
          © {year} CRITIQ · MIT LICENSE
        </span>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.75rem',
            color: '#444',
            letterSpacing: '0.06em',
          }}
        >
          <span>CRAFTED BY</span>
          <a
            href="https://github.com/darain24"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c8f135', textDecoration: 'none', fontWeight: 700 }}
          >
            SYED DARAIN QAMAR (@darain24)
          </a>
        </div>
      </div>
    </footer>
  );
}
