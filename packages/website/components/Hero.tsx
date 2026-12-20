'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { GitHubIcon, VSCodeIcon, NpmIcon, ClaudeIcon, LightningIcon } from './Icons';

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const wordVariant = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.75, ease, delay: i * 0.12 },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, delay: i * 0.1 },
  }),
};

// ─── Setup tabs ───────────────────────────────────────────────────────────────
const SETUP_TABS = [
  {
    id: 'action',
    label: 'GitHub Action',
    icon: <GitHubIcon size={18} color="#f0ede6" />,
    steps: [
      {
        title: 'Get a free API key',
        cmd: '# Visit console.groq.com/keys and copy your key',
        comment: true,
      },
      {
        title: 'Add repo secret',
        cmd: '# GitHub → Settings → Secrets → Actions\n# Add GROQ_API_KEY with your key',
        comment: true,
      },
      {
        title: 'Add workflow file',
        cmd: `# .github/workflows/review.yml\nuses: darain24/critiq@v1\nwith:\n  groq-api-key: \${{ secrets.GROQ_API_KEY }}`,
      },
      {
        title: 'Open a pull request',
        cmd: '# Critiq posts line-level findings automatically',
        comment: true,
      },
    ],
  },
  {
    id: 'vscode',
    label: 'VS Code',
    icon: <VSCodeIcon size={18} />,
    steps: [
      {
        title: 'Install extension',
        cmd: `code --install-extension darain24.ai-code-review-vscode`,
      },
      {
        title: 'Set your API key',
        cmd: `# ⌘⇧P → "Critiq: Set API Key"\n# Paste Groq, Cerebras, or Gemini key`,
        comment: true,
      },
      {
        title: 'Review in editor',
        cmd: `# ⌘⇧P → "Critiq: Review Current File"\n# Highlights diagnostics with 1-click fixes`,
        comment: true,
      },
    ],
  },
  {
    id: 'npm',
    label: 'npm Engine',
    icon: <NpmIcon size={18} />,
    steps: [
      { title: 'Install core package', cmd: `npm install @critiq-dev/review-core` },
      {
        title: 'Run programmatic review',
        cmd: `import { reviewDiff } from '@critiq-dev/review-core';\n\nconst findings = await reviewDiff(diff, {\n  categories: ['bug', 'security'],\n  language: 'typescript',\n});`,
      },
    ],
  },
  {
    id: 'mcp',
    label: 'MCP / Claude',
    icon: <ClaudeIcon size={18} />,
    steps: [
      {
        title: 'Configure MCP server',
        cmd: `// claude_desktop_config.json\n{\n  "mcpServers": {\n    "critiq": {\n      "command": "npx",\n      "args": ["-y", "@critiq-dev/review-mcp-server"],\n      "env": { "GROQ_API_KEY": "your-key" }\n    }\n  }\n}`,
      },
      { title: 'Ask Claude to review', cmd: `# "Review this git diff with critiq"`, comment: true },
    ],
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <motion.button
      onClick={copy}
      whileTap={{ scale: 0.92 }}
      style={{
        background: copied ? '#c8f13522' : '#1a1a1a',
        border: `1px solid ${copied ? '#c8f135' : '#2a2a2a'}`,
        color: copied ? '#c8f135' : '#666',
        fontSize: '0.65rem',
        letterSpacing: '0.08em',
        fontWeight: 700,
        padding: '0.25rem 0.6rem',
        borderRadius: '3px',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
    >
      {copied ? '✓ COPIED' : 'COPY'}
    </motion.button>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const tab = SETUP_TABS[activeTab];

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '10rem 3rem 6rem',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      {/* Background grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(200,241,53,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(200,241,53,0.025) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        style={{
          position: 'absolute',
          top: '15%',
          right: '-5%',
          width: '650px',
          height: '650px',
          background: 'radial-gradient(circle, rgba(200,241,53,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', maxWidth: '1240px', margin: '0 auto', width: '100%' }}>
        {/* ── Headline + Setup side-by-side with generous breathing room ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: '6rem',
            alignItems: 'center',
          }}
        >
          {/* LEFT: Spacious, confident typography */}
          <div>
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '1px solid #222',
                borderRadius: '100px',
                padding: '0.4rem 1rem',
                marginBottom: '2rem',
                fontSize: '0.75rem',
                color: '#777',
                letterSpacing: '0.08em',
                background: 'rgba(10,10,10,0.6)',
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#c8f135',
                  display: 'inline-block',
                  boxShadow: '0 0 8px #c8f135',
                }}
              />
              OPEN SOURCE · MIT LICENSE · ZERO SUBSCRIPTION
            </motion.div>

            {/* Giant Title */}
            <h1
              style={{
                fontSize: 'clamp(3.5rem, 8vw, 7.2rem)',
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: '-0.035em',
                textTransform: 'uppercase',
                marginBottom: '2rem',
              }}
            >
              {['CATCH BUGS', 'BEFORE', 'THEY SHIP'].map((line, li) => (
                <div key={li} style={{ overflow: 'hidden', display: 'block' }}>
                  <motion.span
                    custom={li}
                    variants={wordVariant}
                    initial="hidden"
                    animate="visible"
                    style={{
                      display: 'block',
                      color: li === 1 ? '#c8f135' : '#f0ede6',
                      fontFamily: "'Roboto', sans-serif",
                      fontWeight: 900,
                    }}
                  >
                    {line}
                  </motion.span>
                </div>
              ))}
            </h1>

            {/* Clean Subtext */}
            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                fontSize: '1.05rem',
                color: '#777',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: '520px',
              }}
            >
              Automated AI code review for VS Code, GitHub PRs, and MCP agents. Bring your own Groq,
              Cerebras, or Gemini keys — direct client HTTPS calls with zero subscriptions and zero
              data retained.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                alignItems: 'center',
                marginBottom: '2.5rem',
              }}
            >
              <motion.a
                href="https://github.com/marketplace/actions/critiq-ai-code-review"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: '#c8f135',
                  color: '#0a0a0a',
                  padding: '0.95rem 2rem',
                  borderRadius: '5px',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 0 24px rgba(200, 241, 53, 0.25)',
                }}
              >
                <GitHubIcon size={16} color="#0a0a0a" /> GITHUB MARKETPLACE ↗
              </motion.a>

              <motion.a
                href="https://github.com/darain24/critiq"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, borderColor: '#444' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  border: '1px solid #282828',
                  color: '#f0ede6',
                  padding: '0.95rem 1.75rem',
                  borderRadius: '5px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(15,15,15,0.6)',
                }}
              >
                ★ STAR ON GITHUB
              </motion.a>
            </motion.div>

            {/* Single clean install pill */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1rem',
                background: '#0c0c0c',
                border: '1px solid #1e1e1e',
                borderRadius: '6px',
                padding: '0.55rem 0.85rem 0.55rem 1rem',
                fontFamily: 'monospace',
                fontSize: '0.8rem',
              }}
            >
              <span style={{ color: '#555' }}>$</span>
              <span style={{ color: '#f0ede6' }}>npm install @critiq-dev/review-core</span>
              <CopyButton text="npm install @critiq-dev/review-core" />
            </motion.div>
          </div>

          {/* RIGHT: Elevated Setup Guide Terminal Window */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            style={{
              background: '#0c0c0c',
              border: '1px solid #1c1c1c',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 50px rgba(200,241,53,0.03)',
            }}
          >
            {/* Terminal Window Header */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                borderBottom: '1px solid #181818',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#080808',
              }}
            >
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                {['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '50%',
                      background: c,
                      opacity: 0.8,
                    }}
                  />
                ))}
              </div>
              <span
                style={{
                  fontSize: '0.72rem',
                  color: '#555',
                  fontFamily: 'monospace',
                  letterSpacing: '0.08em',
                }}
              >
                QUICK SETUP GUIDE
              </span>
              <span style={{ fontSize: '0.68rem', color: '#c8f135', fontFamily: 'monospace' }}>
                ● READY
              </span>
            </div>

            {/* Surface Tabs */}
            <div
              style={{ display: 'flex', borderBottom: '1px solid #181818', background: '#090909' }}
            >
              {SETUP_TABS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTab(i);
                    setActiveStep(0);
                  }}
                  style={{
                    flex: 1,
                    background: activeTab === i ? '#0c0c0c' : 'transparent',
                    border: 'none',
                    borderRight: i < SETUP_TABS.length - 1 ? '1px solid #181818' : 'none',
                    borderBottom: activeTab === i ? '2px solid #c8f135' : '2px solid transparent',
                    padding: '0.85rem 0.6rem',
                    cursor: 'pointer',
                    color: activeTab === i ? '#f0ede6' : '#555',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.3rem',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{ opacity: activeTab === i ? 1 : 0.6 }}>{t.icon}</div>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            {/* Step Navigator Bar */}
            <div
              style={{ display: 'flex', borderBottom: '1px solid #181818', background: '#0a0a0a' }}
            >
              {tab.steps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    borderRight: i < tab.steps.length - 1 ? '1px solid #161616' : 'none',
                    padding: '0.65rem 0.4rem',
                    cursor: 'pointer',
                    color: activeStep === i ? '#c8f135' : '#444',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    transition: 'all 0.2s',
                  }}
                >
                  <span
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: activeStep === i ? '#c8f135' : '#181818',
                      color: activeStep === i ? '#0a0a0a' : '#666',
                      fontSize: '0.6rem',
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {i + 1}
                  </span>
                  STEP {i + 1}
                </button>
              ))}
            </div>

            {/* Active Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${activeStep}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                style={{ padding: '1.75rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#f0ede6' }}>
                    <span style={{ color: '#c8f135', marginRight: '0.4rem' }}>
                      0{activeStep + 1}.
                    </span>
                    {tab.steps[activeStep].title}
                  </p>
                  {!tab.steps[activeStep].comment && (
                    <CopyButton text={tab.steps[activeStep].cmd} />
                  )}
                </div>

                <div
                  style={{
                    background: '#080808',
                    border: '1px solid #1a1a1a',
                    borderRadius: '6px',
                    padding: '1.1rem 1.2rem',
                    fontFamily: 'monospace',
                    fontSize: '0.76rem',
                    lineHeight: 1.7,
                    color: tab.steps[activeStep].comment ? '#555' : '#aaa',
                    overflowX: 'auto',
                    whiteSpace: 'pre',
                  }}
                >
                  {tab.steps[activeStep].cmd.split('\n').map((line, li) => (
                    <div key={li}>
                      {line.startsWith('#') || line.startsWith('//') ? (
                        <span style={{ color: '#4a4a4a' }}>{line}</span>
                      ) : line.includes('critiq') || line.includes('review') ? (
                        <span style={{ color: '#c8f135' }}>{line}</span>
                      ) : (
                        <span>{line}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Step controls */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '1.5rem',
                  }}
                >
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    style={{
                      background: 'none',
                      border: '1px solid #222',
                      color: activeStep === 0 ? '#333' : '#777',
                      padding: '0.45rem 1rem',
                      fontSize: '0.72rem',
                      cursor: activeStep === 0 ? 'not-allowed' : 'pointer',
                      borderRadius: '4px',
                      letterSpacing: '0.06em',
                      fontWeight: 600,
                    }}
                  >
                    ← PREV
                  </button>

                  <div style={{ display: 'flex', gap: '0.3rem' }}>
                    {tab.steps.map((_, dotIdx) => (
                      <div
                        key={dotIdx}
                        onClick={() => setActiveStep(dotIdx)}
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: activeStep === dotIdx ? '#c8f135' : '#222',
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                  </div>

                  {activeStep < tab.steps.length - 1 ? (
                    <button
                      onClick={() => setActiveStep(activeStep + 1)}
                      style={{
                        background: '#c8f135',
                        border: 'none',
                        color: '#0a0a0a',
                        padding: '0.45rem 1.1rem',
                        fontSize: '0.72rem',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        letterSpacing: '0.06em',
                        fontWeight: 800,
                      }}
                    >
                      NEXT STEP →
                    </button>
                  ) : (
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: '#c8f135',
                        letterSpacing: '0.06em',
                        fontWeight: 700,
                      }}
                    >
                      ✓ READY TO RUN
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom minimal requirement note */}
            <div
              style={{
                padding: '0.85rem 1.25rem',
                background: '#080808',
                borderTop: '1px solid #161616',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <LightningIcon size={14} color="#c8f135" />
              <span style={{ fontSize: '0.72rem', color: '#666' }}>
                Requires free API key from{' '}
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#aaa', textDecoration: 'underline' }}
                >
                  Groq
                </a>
                {', '}
                <a
                  href="https://cloud.cerebras.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#aaa', textDecoration: 'underline' }}
                >
                  Cerebras
                </a>
                {', or '}
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#aaa', textDecoration: 'underline' }}
                >
                  Gemini
                </a>
                . Zero platform fees.
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator with breathing room */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: '6rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
        >
          <motion.div
            animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(to bottom, #c8f135, transparent)',
              transformOrigin: 'top',
            }}
          />
          <span style={{ fontSize: '0.68rem', color: '#444', letterSpacing: '0.14em' }}>
            SCROLL TO EXPLORE
          </span>
        </motion.div>
      </div>
    </section>
  );
}
