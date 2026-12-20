'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function HeroTelemetry() {
  const [activeNode, setActiveNode] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const architectureNodes = [
    {
      title: '1. YOUR HOST / CI RUNNER',
      subtitle: 'VS Code · GitHub Action · MCP',
      desc: 'Reads only added git diff hunks directly from your local filesystem or GitHub event payload.',
      badge: 'SOURCE',
      badgeColor: '#60a5fa',
    },
    {
      title: '2. CRITIQ CORE ENGINE',
      subtitle: 'Zod Schema · Provider Fallback · JSON Repair',
      desc: 'Parses diffs, constructs strict prompt, validates model output, and repairs malformed JSON in-memory.',
      badge: 'PROCESSING',
      badgeColor: '#c8f135',
    },
    {
      title: '3. ZERO-DATA AI INFERENCE',
      subtitle: 'Groq · Cerebras · Google Gemini',
      desc: 'Direct HTTPS calls using YOUR personal keys. Zero intermediaries, zero databases, zero code saved.',
      badge: 'INFERENCE',
      badgeColor: '#f43f5e',
    },
  ];

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.8rem',
        }}
      >
        <p style={{ fontSize: '0.68rem', color: '#444', letterSpacing: '0.1em', fontWeight: 700 }}>
          ARCHITECTURE & ZERO-TRUST PRIVACY
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#c8f135',
              display: 'inline-block',
              boxShadow: '0 0 8px #c8f135',
            }}
          />
          <span
            style={{
              fontSize: '0.65rem',
              color: '#c8f135',
              fontFamily: 'monospace',
              letterSpacing: '0.05em',
              fontWeight: 700,
            }}
          >
            ZERO-SERVER ARCHITECTURE
          </span>
        </div>
      </div>

      <div
        style={{
          background: '#0d0d0d',
          border: '1px solid #1a1a1a',
          borderRadius: '8px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Animated circuit scan line */}
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #c8f135, transparent)',
            zIndex: 2,
          }}
        />

        {/* Top telemetry bar */}
        <div
          style={{
            padding: '0.8rem 1.2rem',
            borderBottom: '1px solid #1a1a1a',
            background: '#080808',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.7rem', fontFamily: 'monospace', color: '#888' }}>
              DIAGNOSTIC PIPELINE
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                padding: '0.1rem 0.4rem',
                borderRadius: '3px',
                background: '#c8f13518',
                color: '#c8f135',
                fontWeight: 700,
              }}
            >
              STANDALONE
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: '#555', fontFamily: 'monospace' }}>
              ENGINE: v1.0.2
            </span>
            <span style={{ fontSize: '0.65rem', color: '#555', fontFamily: 'monospace' }}>
              DATABASE: NONE
            </span>
          </div>
        </div>

        {/* Visual interactive diagram cards */}
        <div
          style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
        >
          {architectureNodes.map((node, i) => {
            const isSelected = activeNode === i;
            return (
              <motion.div
                key={i}
                onClick={() => setActiveNode(i)}
                whileHover={{ scale: 1.01 }}
                style={{
                  padding: '0.9rem 1rem',
                  borderRadius: '6px',
                  border: isSelected ? '1px solid #c8f135' : '1px solid #1f1f1f',
                  background: isSelected ? 'rgba(200, 241, 53, 0.04)' : '#090909',
                  cursor: 'pointer',
                  transition: 'border-color 0.25s, background 0.25s',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.3rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: isSelected ? '#f0ede6' : '#aaa',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {node.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.6rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: node.badgeColor,
                      border: `1px solid ${node.badgeColor}44`,
                      padding: '0.15rem 0.45rem',
                      borderRadius: '100px',
                    }}
                  >
                    {node.badge}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: '0.7rem',
                    color: isSelected ? '#c8f135' : '#666',
                    fontFamily: 'monospace',
                    marginBottom: '0.35rem',
                  }}
                >
                  {node.subtitle}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.55 }}>{node.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* 4 Pillars Security & Privacy Badges */}
        <div
          style={{
            padding: '1rem 1.2rem',
            background: '#080808',
            borderTop: '1px solid #1a1a1a',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.75rem',
          }}
        >
          {[
            { title: 'No Critiq Backend', desc: 'No servers to breach or intercept', icon: '🛡️' },
            { title: 'Client-Side Caching', desc: 'Local atomic cache on disk only', icon: '💾' },
            { title: 'Strict Zod Schemas', desc: 'Hallucinated keys auto-repaired', icon: '⚡' },
            { title: 'Direct HTTPS Auth', desc: 'Keys never leave host memory', icon: '🔒' },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                padding: '0.5rem',
                borderRadius: '4px',
                background: '#0d0d0d',
                border: '1px solid #181818',
              }}
            >
              <span style={{ fontSize: '0.95rem' }}>{item.icon}</span>
              <div>
                <p
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: '#f0ede6',
                    marginBottom: '0.1rem',
                  }}
                >
                  {item.title}
                </p>
                <p style={{ fontSize: '0.65rem', color: '#555', lineHeight: 1.4 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
