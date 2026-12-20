'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, slideRight, slideLeft } from './animations';

const tabs = [
  {
    label: 'GitHub Action',
    code: `# .github/workflows/review.yml
name: AI Code Review
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: darain24/critiq@v1
        with:
          groq-api-key: \${{ secrets.GROQ_API_KEY }}`,
  },
  {
    label: 'VS Code',
    code: `// Open Command Palette (⌘⇧P) and run:
// "Critiq: Set API Key"
// Enter your Groq, Cerebras, or Gemini key.

// Then run:
// "Critiq: Review Current File"
// "Critiq: Review Selection"
// "Critiq: Review Staged Changes"

// Findings appear as diagnostics and in
// the results webview with one-click fixes.`,
  },
  {
    label: 'MCP Server',
    code: `// Claude Desktop / claude_desktop_config.json
{
  "mcpServers": {
    "ai-code-review": {
      "command": "npx",
      "args": ["-y", "@critiq-dev/review-mcp-server"],
      "env": {
        "GROQ_API_KEY": "your-key"
      }
    }
  }
}

// Tool: review_code
// Input: { "diff": "...", "language": "ts" }`,
  },
  {
    label: 'Core API',
    code: `import { reviewDiff } from '@critiq-dev/review-core';

const findings = await reviewDiff(unifiedDiff, {
  categories: ['bug', 'security'],
  language: 'typescript',
  cacheKey: \`\${commitSha}:\${fileHash}\`,
});

// findings: Array<{
//   file: string
//   line: number
//   category: 'bug' | 'security' | 'style' | 'performance'
//   severity: string
//   message: string
//   suggestion?: string
// }>`,
  },
];

export default function CodeSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      style={{
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
        padding: '7rem 2.5rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'start',
          }}
        >
          {/* Left — slides in from left */}
          <Reveal variants={slideRight}>
            <div>
              <p
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  color: '#c8f135',
                  marginBottom: '1rem',
                  fontWeight: 600,
                }}
              >
                QUICK START
              </p>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  textTransform: 'uppercase',
                  lineHeight: 1.05,
                  marginBottom: '1.5rem',
                }}
              >
                USE IT YOUR
                <br />
                WAY.
              </h2>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#555',
                  lineHeight: 1.8,
                  marginBottom: '2.5rem',
                }}
              >
                One review engine. Three surfaces. Pick the one that fits your workflow — or use all
                three.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {tabs.map((t, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActive(i)}
                    whileHover={{ x: 4 }}
                    style={{
                      background: 'none',
                      border: 'none',
                      borderLeft: `2px solid ${active === i ? '#c8f135' : '#1a1a1a'}`,
                      padding: '1rem 1.5rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: active === i ? '#f0ede6' : '#444',
                      fontWeight: active === i ? 700 : 400,
                      fontSize: '0.9rem',
                      letterSpacing: '0.06em',
                      transition: 'color 0.2s, border-color 0.2s',
                    }}
                  >
                    {t.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right — slides in from right */}
          <Reveal variants={slideLeft}>
            <motion.div
              style={{
                background: '#0f0f0f',
                border: '1px solid #1f1f1f',
                borderRadius: '8px',
                overflow: 'hidden',
                fontFamily: "'Roboto Mono', monospace",
              }}
            >
              {/* Code header */}
              <div
                style={{
                  padding: '0.9rem 1.25rem',
                  borderBottom: '1px solid #1a1a1a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => (
                    <div
                      key={i}
                      style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }}
                    />
                  ))}
                </div>
                <motion.span
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ fontSize: '0.7rem', color: '#333', letterSpacing: '0.08em' }}
                >
                  {tabs[active].label}
                </motion.span>
              </div>

              {/* Animated code content */}
              <div style={{ position: 'relative', minHeight: '320px' }}>
                <AnimatePresence mode="wait">
                  <motion.pre
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    style={{
                      padding: '1.75rem',
                      fontSize: '0.78rem',
                      lineHeight: 1.75,
                      color: '#888',
                      overflowX: 'auto',
                      whiteSpace: 'pre',
                    }}
                  >
                    {tabs[active].code.split('\n').map((line, i) => (
                      <div key={i}>
                        {line.startsWith('//') || line.startsWith('#') ? (
                          <span style={{ color: '#3a3a3a' }}>{line}</span>
                        ) : line.includes('critiq') || line.includes('review') ? (
                          <span>
                            {line.split(/(critiq|review_code|reviewDiff)/g).map((part, j) =>
                              part === 'critiq' ||
                              part === 'review_code' ||
                              part === 'reviewDiff' ? (
                                <span key={j} style={{ color: '#c8f135' }}>
                                  {part}
                                </span>
                              ) : (
                                <span key={j}>{part}</span>
                              ),
                            )}
                          </span>
                        ) : (
                          <span>{line}</span>
                        )}
                      </div>
                    ))}
                  </motion.pre>
                </AnimatePresence>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
