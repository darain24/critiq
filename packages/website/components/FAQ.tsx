'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, fadeUp } from './animations';

const faqs = [
  {
    q: 'Is Critiq really free?',
    a: 'Yes. The code is MIT-licensed and the packages are free on npm. You bring your own provider key — Groq and Gemini both have generous free tiers. There is no Critiq subscription, billing, or usage cap.',
  },
  {
    q: 'Does my code leave my machine?',
    a: 'Only the diff (changed lines) is sent to your chosen AI provider, using your key. No code is ever sent to Critiq servers because there are none. For VS Code and MCP, the request goes from your machine directly to the provider.',
  },
  {
    q: 'Which provider should I use?',
    a: 'If latency matters, start with Groq. If you want redundancy, set all three keys — Critiq tries Groq first, falls back to Cerebras, then Gemini. Rate limit errors trigger fallback; auth errors are reported immediately.',
  },
  {
    q: 'Can I limit what Critiq reviews?',
    a: 'Yes. Set the `categories` input (bug, security, style, performance) and `min-severity` to narrow the scope. Add a `.reviewconfig.json` to ignore paths or customize per-repo. For the GitHub Action, review is scoped to added diff lines only.',
  },
  {
    q: 'How is the GitHub Action different from the VS Code extension?',
    a: 'The GitHub Action posts inline comments on pull request diffs — reviewers see feedback before merging. The VS Code extension works on your local files and staged changes in real time. Both use the same core engine.',
  },
  {
    q: 'What is the MCP server for?',
    a: 'If you use an AI coding agent (like Claude Code or Cursor) that supports the Model Context Protocol, the MCP server exposes a `review_code` tool. The agent can call it on any diff as part of its workflow.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      style={{
        padding: '7rem 2.5rem',
        background: '#0d0d0d',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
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
            FAQ
          </p>
        </Reveal>
        <Reveal variants={fadeUp} delay={0.08}>
          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              lineHeight: 1,
              marginBottom: '4rem',
            }}
          >
            QUESTIONS,
            <br />
            ANSWERED.
          </h2>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.06 }}
              style={{
                borderTop: '1px solid #1a1a1a',
                borderBottom: i === faqs.length - 1 ? '1px solid #1a1a1a' : 'none',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '1.75rem 0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  textAlign: 'left',
                  gap: '1rem',
                }}
              >
                <span
                  style={{ fontSize: '1rem', fontWeight: 600, color: '#f0ede6', lineHeight: 1.4 }}
                >
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{
                    fontSize: '1.25rem',
                    color: '#c8f135',
                    flexShrink: 0,
                    fontWeight: 300,
                    display: 'inline-block',
                  }}
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: '#555',
                        lineHeight: 1.8,
                        paddingBottom: '1.75rem',
                      }}
                    >
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
