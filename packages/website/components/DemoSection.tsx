'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

// ─── Mock code with intentional issues that Critiq will "find" ───────────────
const CODE_LINES = [
  { text: `async function fetchUser(id) {`, indent: 0 },
  {
    text: `  const res = await fetch('/api/users/' + id)`,
    indent: 0,
    bug: true,
    bugType: 'security',
    msg: 'String concatenation in URL — use template literal or encodeURIComponent to prevent injection.',
  },
  {
    text: `  const data = res.json()`,
    indent: 0,
    bug: true,
    bugType: 'bug',
    msg: 'Missing await — res.json() returns a Promise. Add await or the data will always be a Promise object.',
  },
  {
    text: `  if (data.role == 'admin') {`,
    indent: 0,
    bug: true,
    bugType: 'style',
    msg: 'Use === instead of == for strict equality comparison.',
  },
  { text: `    return data`, indent: 0 },
  { text: `  }`, indent: 0 },
  {
    text: `  console.log(data)`,
    indent: 0,
    bug: true,
    bugType: 'style',
    msg: 'Remove debug console.log before committing.',
  },
  { text: `  return null`, indent: 0 },
  { text: `}`, indent: 0 },
];

const CATEGORY_COLORS: Record<string, string> = {
  bug: '#f87171',
  security: '#fb923c',
  style: '#a78bfa',
  performance: '#34d399',
};

const STEPS = [
  { label: 'Opening file…', duration: 800 },
  { label: 'Running Critiq: Review Current File', duration: 1200 },
  { label: 'Sending diff to Groq…', duration: 1400 },
  { label: 'Parsing findings…', duration: 900 },
  { label: 'Review complete — 4 findings', duration: 999999 },
];

export default function DemoSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-100px' });

  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const [visibleFindings, setVisibleFindings] = useState<number[]>([]);
  const [activePanel, setActivePanel] = useState<number | null>(null);

  // Auto-start when section comes into view, reset when it leaves
  useEffect(() => {
    if (!inView) {
      const reset = setTimeout(() => {
        setPhase('idle');
        setStepIdx(0);
        setVisibleFindings([]);
        setActivePanel(null);
      }, 0);
      return () => clearTimeout(reset);
    }
    const t = setTimeout(() => runDemo(), 600);
    return () => clearTimeout(t);
  }, [inView]);

  function runDemo() {
    setPhase('running');
    setStepIdx(0);
    setVisibleFindings([]);
    setActivePanel(null);

    let idx = 0;
    function nextStep() {
      if (idx >= STEPS.length - 1) {
        setPhase('done');
        // Reveal findings one by one
        const bugLines = CODE_LINES.map((l, i) => ({ l, i })).filter(({ l }) => l.bug);
        bugLines.forEach(({ i }, fi) => {
          setTimeout(
            () => {
              setVisibleFindings((prev) => [...prev, i]);
            },
            fi * 350 + 200,
          );
        });
        return;
      }
      setStepIdx(idx);
      setTimeout(() => {
        idx++;
        nextStep();
      }, STEPS[idx].duration);
    }
    nextStep();
  }

  const bugLines = CODE_LINES.filter((l) => l.bug);

  return (
    <section
      ref={ref}
      style={{
        padding: '7rem 2.5rem',
        background: '#080808',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            marginBottom: '3.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                color: '#c8f135',
                marginBottom: '0.75rem',
                fontWeight: 600,
              }}
            >
              LIVE DEMO
            </p>
            <h2
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              WATCH IT
              <br />
              FIND BUGS.
            </h2>
          </div>
          <button
            onClick={() => {
              setPhase('idle');
              setStepIdx(0);
              setVisibleFindings([]);
              setTimeout(runDemo, 100);
            }}
            style={{
              background: 'none',
              border: '1px solid #2a2a2a',
              color: '#888',
              padding: '0.6rem 1.25rem',
              fontSize: '0.78rem',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              borderRadius: '4px',
              fontWeight: 600,
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = '#c8f135';
              (e.currentTarget as HTMLElement).style.color = '#c8f135';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = '#2a2a2a';
              (e.currentTarget as HTMLElement).style.color = '#888';
            }}
          >
            ↺ REPLAY
          </button>
        </motion.div>

        {/* Main demo window */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
            delay: 0.2,
          }}
          style={{
            border: '1px solid #1f1f1f',
            borderRadius: '10px',
            overflow: 'hidden',
            background: '#0d0d0d',
            boxShadow: '0 0 80px rgba(200,241,53,0.04)',
          }}
        >
          {/* VS Code title bar */}
          <div
            style={{
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid #1a1a1a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0a0a0a',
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
            <span
              style={{
                fontSize: '0.72rem',
                color: '#333',
                letterSpacing: '0.08em',
                fontFamily: 'monospace',
              }}
            >
              fetchUser.ts — Critiq AI Code Review
            </span>
            <div style={{ width: '60px' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', minHeight: '420px' }}>
            {/* Editor pane */}
            <div
              style={{
                padding: '1.5rem 0',
                borderRight: '1px solid #1a1a1a',
                fontFamily: 'monospace',
                fontSize: '0.8rem',
                lineHeight: 1.8,
                overflowX: 'auto',
              }}
            >
              {CODE_LINES.map((line, i) => {
                const hasFinding = visibleFindings.includes(i);
                const isActive = activePanel === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.05 + 0.3, duration: 0.35 }}
                    onClick={() => line.bug && setActivePanel(isActive ? null : i)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 1.5rem',
                      background: isActive
                        ? '#1a1a0f'
                        : hasFinding
                          ? `${CATEGORY_COLORS[line.bugType!]}08`
                          : 'transparent',
                      cursor: line.bug ? 'pointer' : 'default',
                      borderLeft: isActive
                        ? `2px solid ${CATEGORY_COLORS[line.bugType!]}`
                        : '2px solid transparent',
                      transition: 'background 0.25s',
                      position: 'relative',
                    }}
                  >
                    {/* Line number */}
                    <span
                      style={{
                        color: '#2a2a2a',
                        marginRight: '1.5rem',
                        minWidth: '20px',
                        textAlign: 'right',
                        userSelect: 'none',
                        fontSize: '0.72rem',
                      }}
                    >
                      {i + 1}
                    </span>

                    {/* Code text */}
                    <span
                      style={{ color: hasFinding ? '#d4d4d4' : '#555', flex: 1, whiteSpace: 'pre' }}
                    >
                      {line.text}
                    </span>

                    {/* Animated squiggly underline indicator */}
                    <AnimatePresence>
                      {hasFinding && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'backOut' }}
                          style={{
                            marginLeft: '1rem',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            letterSpacing: '0.08em',
                            color: CATEGORY_COLORS[line.bugType!],
                            border: `1px solid ${CATEGORY_COLORS[line.bugType!]}44`,
                            padding: '0.1rem 0.4rem',
                            borderRadius: '3px',
                            textTransform: 'uppercase',
                            flexShrink: 0,
                          }}
                        >
                          {line.bugType}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Right panel — status + findings */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {/* Status bar */}
              <div
                style={{
                  padding: '1rem 1.25rem',
                  borderBottom: '1px solid #1a1a1a',
                  background: '#080808',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stepIdx + phase}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                  >
                    {phase === 'running' && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{
                          width: '10px',
                          height: '10px',
                          border: '1.5px solid #c8f135',
                          borderTopColor: 'transparent',
                          borderRadius: '50%',
                        }}
                      />
                    )}
                    {phase === 'done' && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{ color: '#c8f135', fontSize: '0.9rem' }}
                      >
                        ✓
                      </motion.span>
                    )}
                    {phase === 'idle' && (
                      <div
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: '#2a2a2a',
                        }}
                      />
                    )}
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: phase === 'done' ? '#c8f135' : '#666',
                        fontFamily: 'monospace',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {phase === 'idle'
                        ? 'Waiting…'
                        : STEPS[Math.min(stepIdx, STEPS.length - 1)].label}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Findings panel */}
              <div style={{ flex: 1, padding: '0.75rem', overflowY: 'auto' }}>
                <AnimatePresence>
                  {phase === 'done' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ marginBottom: '0.75rem' }}
                    >
                      <span
                        style={{
                          fontSize: '0.68rem',
                          color: '#444',
                          letterSpacing: '0.1em',
                          fontWeight: 700,
                        }}
                      >
                        FINDINGS
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {bugLines.map((line, fi) => {
                  const lineIdx = CODE_LINES.indexOf(line);
                  const isVisible = visibleFindings.includes(lineIdx);
                  const isActive = activePanel === lineIdx;
                  return (
                    <AnimatePresence key={fi}>
                      {isVisible && (
                        <motion.div
                          initial={{ opacity: 0, x: 20, height: 0 }}
                          animate={{ opacity: 1, x: 0, height: 'auto' }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                          }}
                          onClick={() => setActivePanel(isActive ? null : lineIdx)}
                          style={{
                            marginBottom: '0.5rem',
                            padding: '0.75rem',
                            borderRadius: '4px',
                            border: `1px solid ${isActive ? CATEGORY_COLORS[line.bugType!] : CATEGORY_COLORS[line.bugType!] + '33'}`,
                            background: isActive
                              ? CATEGORY_COLORS[line.bugType!] + '10'
                              : 'transparent',
                            cursor: 'pointer',
                            transition: 'border-color 0.2s, background 0.2s',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginBottom: '0.4rem',
                            }}
                          >
                            <span
                              style={{
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                letterSpacing: '0.1em',
                                color: CATEGORY_COLORS[line.bugType!],
                                textTransform: 'uppercase',
                              }}
                            >
                              {line.bugType}
                            </span>
                            <span
                              style={{
                                fontSize: '0.65rem',
                                color: '#444',
                                fontFamily: 'monospace',
                              }}
                            >
                              L{lineIdx + 1}
                            </span>
                          </div>
                          <p style={{ fontSize: '0.74rem', color: '#666', lineHeight: 1.55 }}>
                            {line.msg}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  );
                })}

                {/* Hint text */}
                {phase === 'done' &&
                  visibleFindings.length === CODE_LINES.filter((l) => l.bug).length && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      style={{
                        fontSize: '0.68rem',
                        color: '#2a2a2a',
                        marginTop: '1rem',
                        letterSpacing: '0.06em',
                        textAlign: 'center',
                      }}
                    >
                      ↑ CLICK A FINDING TO HIGHLIGHT
                    </motion.p>
                  )}
              </div>
            </div>
          </div>

          {/* VS Code status bar */}
          <div
            style={{
              padding: '0.3rem 1.25rem',
              background: '#0a0a0a',
              borderTop: '1px solid #1a1a1a',
              display: 'flex',
              gap: '1.5rem',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '0.65rem', color: '#333', fontFamily: 'monospace' }}>
              TypeScript
            </span>
            <span style={{ fontSize: '0.65rem', color: '#333', fontFamily: 'monospace' }}>
              UTF-8
            </span>
            {phase === 'done' && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  fontSize: '0.65rem',
                  color: '#c8f135',
                  fontFamily: 'monospace',
                  marginLeft: 'auto',
                }}
              >
                Critiq: 4 findings
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Caption labels below demo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '2rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          {[
            { dot: '#f87171', label: 'Bug — logic or runtime error' },
            { dot: '#fb923c', label: 'Security — injection or exposure risk' },
            { dot: '#a78bfa', label: 'Style — quality & consistency' },
            { dot: '#34d399', label: 'Performance — hot-path issues' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: item.dot,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: '0.75rem', color: '#444', letterSpacing: '0.04em' }}>
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
