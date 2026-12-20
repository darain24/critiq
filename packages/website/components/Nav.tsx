'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '1.25rem 2.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s, border-color 0.3s',
        background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #1a1a1a' : '1px solid transparent',
      }}
    >
      {/* Logo / Brand Link with cool hover physics & zero blurry glow */}
      <motion.a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        whileHover="hover"
        initial="initial"
        style={{
          textDecoration: 'none',
          fontFamily: "'Roboto', sans-serif",
          fontWeight: 900,
          fontSize: '1.65rem',
          color: '#c8f135',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          cursor: 'pointer',
        }}
      >
        <motion.span
          variants={{
            initial: { letterSpacing: '-0.02em', y: 0 },
            hover: { letterSpacing: '0.08em', y: -1 },
          }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          CRITIQ
        </motion.span>
        <motion.span
          variants={{
            initial: { opacity: 0, scale: 0.3, x: -3 },
            hover: { opacity: 1, scale: 1, x: 0 },
          }}
          transition={{ duration: 0.2 }}
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#c8f135',
            display: 'inline-block',
          }}
        />
      </motion.a>

      {/* Links */}
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {['Features', 'How it works', 'Docs', 'Marketplace', 'GitHub'].map((item) => (
          <a
            key={item}
            href={
              item === 'Marketplace'
                ? 'https://github.com/marketplace/actions/critiq-ai-code-review'
                : item === 'GitHub'
                  ? 'https://github.com/darain24/critiq'
                  : item === 'Docs'
                    ? 'https://github.com/darain24/critiq#readme'
                    : `#${item.toLowerCase().replace(/ /g, '-')}`
            }
            target={
              item === 'GitHub' || item === 'Docs' || item === 'Marketplace' ? '_blank' : undefined
            }
            rel={
              item === 'GitHub' || item === 'Docs' || item === 'Marketplace'
                ? 'noopener noreferrer'
                : undefined
            }
            style={{
              color: '#888',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 500,
              letterSpacing: '0.04em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#f0ede6')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#888')}
          >
            {item}
          </a>
        ))}
        <a
          href="https://github.com/darain24/critiq"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#c8f135',
            color: '#0a0a0a',
            padding: '0.5rem 1.25rem',
            borderRadius: '4px',
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textDecoration: 'none',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = '0.85';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.opacity = '1';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
          }}
        >
          GET STARTED
        </a>
      </div>
    </nav>
  );
}
