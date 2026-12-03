import { motion, useReducedMotion } from 'motion/react';

interface ProjectSchematicProps {
  projectId: string;
  active?: boolean;
}

/**
 * Reusable travelling telemetry packet along an orthogonal or straight path.
 * Fades in cleanly at launch and fades out before looping to prevent visual jumps.
 */
function SignalPacket({
  cx,
  cy,
  duration = 2.2,
  delay = 0,
  r = 2.4,
}: {
  cx: number[];
  cy: number[];
  duration?: number;
  delay?: number;
  r?: number;
}) {
  return (
    <motion.circle
      r={r}
      className="sch-dot-active"
      initial={{ cx: cx[0], cy: cy[0], opacity: 0 }}
      animate={{
        cx,
        cy,
        opacity: cx.length > 2 ? [0, 1, 1, 0] : [0, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
        repeatDelay: 0.35,
      }}
    />
  );
}

/**
 * Domain-accurate continuous architectural SVG micro-diagrams for each project card.
 * Flows naturally whenever reduced-motion is not enabled; hover elevates focus subtly.
 */
export function ProjectSchematic({ projectId, active = false }: ProjectSchematicProps) {
  const reduce = useReducedMotion();
  const ambient = !reduce;

  switch (projectId) {
    case 'enterprise-rag-assistant':
      // SOP Doc chunks -> Vector embedding orbit -> Verified grounded citation
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <rect x="4" y="6" width="28" height="32" rx="2.5" className="sch-box" />
          <line x1="10" y1="14" x2="26" y2="14" className="sch-line-muted" />
          <line x1="10" y1="22" x2="23" y2="22" className="sch-line-muted" />
          <line x1="10" y1="30" x2="26" y2="30" className="sch-line-muted" />
          {ambient && (
            <motion.rect
              x="8.5"
              width="19"
              height="4.5"
              rx="1"
              className="sch-area-accent"
              animate={{ y: [11.75, 19.75, 27.75, 11.75] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <path d="M 32 22 L 56 22" className="sch-line-soft" />
          <path d="M 84 22 L 108 22" className="sch-line-soft" />

          {ambient && (
            <>
              <SignalPacket cx={[34, 56]} cy={[22, 22]} duration={1.7} />
              <SignalPacket cx={[84, 107]} cy={[22, 22]} duration={1.7} delay={0.85} />
            </>
          )}

          <motion.circle
            cx="70"
            cy="22"
            r="12.5"
            fill="none"
            stroke="var(--accent, var(--color-primary))"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            opacity={active ? 0.95 : 0.7}
            animate={ambient ? { rotate: 360 } : undefined}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '70px 22px' }}
          />
          <circle cx="70" cy="22" r="7" className="sch-node-accent" />
          <motion.circle
            cx="70"
            cy="22"
            r="2.6"
            className="sch-dot-active"
            animate={ambient ? { scale: [0.9, 1.35, 0.9], opacity: [0.7, 1, 0.7] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '70px 22px' }}
          />

          <rect x="110" y="9" width="28" height="26" rx="2.5" className="sch-box-accent" />
          <motion.path
            d="M 117.5 22 L 122 26.5 L 130.5 17.5"
            className="sch-signal"
            animate={ambient ? { opacity: [0.65, 1, 0.65] } : undefined}
            transition={{ duration: 2.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'mcp-plane-integration':
      // AI Client -> Asyncio MCP Hub -> Fan-out Plane REST resources
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <rect x="4" y="11" width="26" height="22" rx="2.5" className="sch-box-accent" />
          <line x1="10" y1="18.5" x2="24" y2="18.5" className="sch-signal" />
          <line x1="10" y1="25.5" x2="19" y2="25.5" className="sch-line-soft" />

          <path d="M 30 22 L 56 22" className="sch-line-soft" />
          <path d="M 62 22 L 82 22 L 82 8.5 L 102 8.5" className="sch-line-soft" />
          <path d="M 62 22 L 102 22" className="sch-line-soft" />
          <path d="M 62 22 L 82 22 L 82 35.5 L 102 35.5" className="sch-line-soft" />

          <motion.circle
            cx="58"
            cy="22"
            r="9"
            className="sch-halo"
            animate={
              ambient ? { scale: [0.85, 1.35, 0.85], opacity: [0.55, 0.15, 0.55] } : undefined
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '58px 22px' }}
          />
          <circle cx="58" cy="22" r="5" className="sch-node-accent" />
          <circle cx="58" cy="22" r="2" className="sch-dot-active" />

          <rect x="103" y="4" width="35" height="9" rx="1.5" className="sch-box" />
          <rect x="103" y="17.5" width="35" height="9" rx="1.5" className="sch-box" />
          <rect x="103" y="31" width="35" height="9" rx="1.5" className="sch-box" />
          <line x1="115" y1="8.5" x2="132" y2="8.5" className="sch-line-muted" />
          <line x1="115" y1="22" x2="132" y2="22" className="sch-line-muted" />
          <line x1="115" y1="35.5" x2="132" y2="35.5" className="sch-line-muted" />

          {[8.5, 22, 35.5].map((cy, idx) => (
            <motion.circle
              key={cy}
              cx="109"
              cy={cy}
              r="2.1"
              className="sch-dot-active"
              animate={
                ambient ? { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] } : undefined
              }
              transition={{
                duration: 2.4,
                delay: idx * 0.8 + 1.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `109px ${cy}px` }}
            />
          ))}

          {ambient && (
            <>
              <SignalPacket
                cx={[32, 58, 82, 102]}
                cy={[22, 22, 8.5, 8.5]}
                duration={2.0}
                delay={0}
              />
              <SignalPacket
                cx={[32, 58, 82, 102]}
                cy={[22, 22, 22, 22]}
                duration={2.0}
                delay={0.8}
              />
              <SignalPacket
                cx={[32, 58, 82, 102]}
                cy={[22, 22, 35.5, 35.5]}
                duration={2.0}
                delay={1.6}
              />
            </>
          )}
        </svg>
      );

    case 'lms-automation-portal':
      // Candidate Intake -> Continuous Orchestration Gear -> Live Assessment Ledger
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <rect x="4" y="8" width="28" height="28" rx="2.5" className="sch-box" />
          <line x1="10" y1="16" x2="26" y2="16" className="sch-line-muted" />
          <line x1="10" y1="22" x2="23" y2="22" className="sch-line-muted" />
          <line x1="10" y1="28" x2="26" y2="28" className="sch-line-muted" />

          <motion.line
            x1="33"
            y1="22"
            x2="54"
            y2="22"
            className="sch-signal"
            strokeDasharray="4 4"
            animate={ambient ? { strokeDashoffset: [0, -16] } : undefined}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.line
            x1="90"
            y1="22"
            x2="111"
            y2="22"
            className="sch-signal"
            strokeDasharray="4 4"
            animate={ambient ? { strokeDashoffset: [0, -16] } : undefined}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />

          <motion.circle
            cx="72"
            cy="22"
            r="13.5"
            fill="none"
            stroke="var(--accent, var(--color-primary))"
            strokeWidth="1.4"
            strokeDasharray="6 3"
            animate={ambient ? { rotate: 360 } : undefined}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '72px 22px' }}
          />
          <motion.circle
            cx="72"
            cy="22"
            r="8.5"
            fill="var(--accent-bg, var(--color-primary-subtle))"
            stroke="var(--accent, var(--color-primary))"
            strokeWidth="1.4"
            strokeDasharray="3 2.5"
            animate={ambient ? { rotate: -360 } : undefined}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '72px 22px' }}
          />
          <circle cx="72" cy="22" r="2.8" className="sch-dot-active" />

          <rect x="112" y="8" width="28" height="28" rx="2.5" className="sch-box-accent" />
          {[
            { x: 118, y: 20, h: 11, dur: 1.5, delay: 0 },
            { x: 124, y: 15, h: 16, dur: 1.8, delay: 0.25 },
            { x: 130, y: 17, h: 14, dur: 1.6, delay: 0.5 },
          ].map((bar) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={bar.y}
              width="3.5"
              height={bar.h}
              rx="1"
              className="sch-dot-active"
              animate={ambient ? { scaleY: [0.7, 1.05, 0.7] } : undefined}
              transition={{
                duration: bar.dur,
                delay: bar.delay,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${bar.x + 1.75}px 31px` }}
            />
          ))}
        </svg>
      );

    case 'arogyam-ai':
      // Healthcare Consultation + Continuous Biometric ECG Trace + Multilingual Bridge
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <motion.circle
            cx="20"
            cy="22"
            r="13.5"
            className="sch-halo"
            animate={
              ambient ? { scale: [0.95, 1.15, 0.95], opacity: [0.55, 0.2, 0.55] } : undefined
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '20px 22px' }}
          />
          <circle cx="20" cy="22" r="10.5" className="sch-box" />
          <line x1="20" y1="16.5" x2="20" y2="27.5" className="sch-signal" />
          <line x1="14.5" y1="22" x2="25.5" y2="22" className="sch-signal" />

          <path
            d="M 35 23 L 49 23 L 54 11 L 61 34 L 68 15 L 73 23 L 100 23"
            className="sch-line-soft"
          />
          <motion.path
            d="M 35 23 L 49 23 L 54 11 L 61 34 L 68 15 L 73 23 L 100 23"
            className="sch-signal"
            strokeDasharray={ambient ? '28 72' : undefined}
            animate={ambient ? { strokeDashoffset: [100, 0] } : undefined}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          />

          <rect x="104" y="9" width="34" height="26" rx="2.5" className="sch-box-accent" />
          <motion.line
            x1="111"
            y1="18"
            x2="131"
            y2="18"
            className="sch-signal"
            animate={ambient ? { opacity: [0.45, 1, 0.45] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="111"
            y1="26"
            x2="125"
            y2="26"
            className="sch-signal"
            animate={ambient ? { opacity: [1, 0.45, 1] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'market-mind-ai':
      // Live Candlestick Ticks + LSTM Forecast Curve & Confidence Cone
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <line x1="6" y1="38" x2="138" y2="38" className="sch-line-muted" />
          <line x1="6" y1="22" x2="138" y2="22" className="sch-line-soft" strokeDasharray="2 3" />

          {[
            { x: 14, y: 24, h: 10, dur: 2.0 },
            { x: 29, y: 19, h: 13, dur: 2.4 },
            { x: 44, y: 22, h: 11, dur: 1.8 },
            { x: 59, y: 16, h: 14, dur: 2.2 },
          ].map((c, idx) => (
            <g key={c.x}>
              <line
                x1={c.x + 2}
                y1={c.y - 4}
                x2={c.x + 2}
                y2={c.y + c.h + 3}
                className="sch-line-muted"
              />
              <motion.rect
                x={c.x}
                y={c.y}
                width="4"
                height={c.h}
                rx="1"
                className={idx === 3 ? 'sch-box-accent' : 'sch-box'}
                animate={ambient ? { scaleY: [0.85, 1.15, 0.85] } : undefined}
                transition={{
                  duration: c.dur,
                  delay: idx * 0.25,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${c.x + 2}px ${c.y + c.h / 2}px` }}
              />
            </g>
          ))}

          <polygon points="75,20 134,6 134,25" className="sch-area-accent" opacity="0.85" />
          <path d="M 10 31 L 26 26 L 42 28 L 58 19 L 75 20" className="sch-signal" />
          <motion.path
            d="M 75 20 Q 104 17 134 11"
            className="sch-signal"
            strokeDasharray="4 3"
            animate={ambient ? { strokeDashoffset: [0, -14] } : undefined}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          />

          <motion.circle
            cx="134"
            cy="11"
            r="6"
            className="sch-halo"
            animate={ambient ? { scale: [0.8, 1.5, 0.8], opacity: [0.65, 0.1, 0.65] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '134px 11px' }}
          />
          <circle cx="134" cy="11" r="3" className="sch-dot-active" />
        </svg>
      );

    case 'ai-speech-therapy-game': {
      // Interactive Speech Equalizer + Pitch Target Bead
      const bars = [
        { h: 10, dur: 1.35, accent: false },
        { h: 18, dur: 1.55, accent: true },
        { h: 28, dur: 1.25, accent: true },
        { h: 16, dur: 1.7, accent: false },
        { h: 32, dur: 1.4, accent: true },
        { h: 22, dur: 1.6, accent: false },
        { h: 26, dur: 1.3, accent: true },
        { h: 14, dur: 1.5, accent: false },
        { h: 20, dur: 1.45, accent: true },
      ];
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <line x1="8" y1="22" x2="136" y2="22" className="sch-line-soft" strokeDasharray="2 3" />
          {bars.map((bar, i) => {
            const x = 18 + i * 12.5;
            const y = 22 - bar.h / 2;
            return (
              <motion.rect
                key={x}
                x={x}
                y={y}
                width="4.5"
                height={bar.h}
                rx="2.25"
                className={bar.accent ? 'sch-dot-active' : 'sch-box-accent'}
                animate={
                  ambient
                    ? {
                        scaleY: i % 2 === 0 ? [0.6, 1.15, 0.6] : [1.1, 0.55, 1.1],
                      }
                    : undefined
                }
                transition={{
                  duration: bar.dur,
                  delay: i * 0.08,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${x + 2.25}px 22px` }}
              />
            );
          })}
          {ambient && (
            <motion.circle
              cx="11"
              r="2.8"
              className="sch-dot-active"
              animate={{ cy: [14, 29, 14] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      );
    }

    case 'surveillance-vit':
      // Vision Transformer 4x3 Patch Token Grid + Gliding Attention Reticle
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const x = 25 + col * 24;
              const y = 5 + row * 12;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="20"
                  height="9.5"
                  rx="1.5"
                  className={row === 1 && col === 1 ? 'sch-box-accent' : 'sch-box'}
                />
              );
            })
          )}

          <motion.g
            animate={
              ambient
                ? {
                    x: [49, 73, 73, 25, 49],
                    y: [17, 17, 5, 17, 17],
                  }
                : { x: 49, y: 17 }
            }
            transition={{
              duration: 6.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <rect
              x="-1.5"
              y="-1.5"
              width="23"
              height="12.5"
              rx="2"
              className="sch-area-accent"
              opacity="0.7"
            />
            <path
              d="M 4 -1.5 L -1.5 -1.5 L -1.5 3.5 M 16 -1.5 L 21.5 -1.5 L 21.5 3.5 M -1.5 6 L -1.5 11 L 4 11 M 21.5 6 L 21.5 11 L 16 11"
              className="sch-signal"
            />
          </motion.g>
        </svg>
      );

    case 'dream-pdf':
      // PDF Sentiment Scan (BERT) -> Expressive RVC Audio Waveform
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          <rect x="6" y="6" width="30" height="32" rx="2.5" className="sch-box" />
          <line x1="12" y1="14" x2="29" y2="14" className="sch-line-muted" />
          <line x1="12" y1="21" x2="27" y2="21" className="sch-line-muted" />
          <line x1="12" y1="28" x2="29" y2="28" className="sch-line-muted" />
          <motion.line
            x1="10"
            x2="32"
            y1="13"
            y2="13"
            className="sch-signal"
            animate={ambient ? { y: [0, 16, 0] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          <path d="M 37 22 L 66 22" className="sch-line-soft" />
          {ambient && <SignalPacket cx={[38, 65]} cy={[22, 22]} duration={1.8} />}

          <rect x="68" y="8" width="70" height="28" rx="3" className="sch-box-accent" />
          {[
            { h: 10, dur: 1.2 },
            { h: 18, dur: 1.5 },
            { h: 14, dur: 1.1 },
            { h: 20, dur: 1.4 },
            { h: 12, dur: 1.6 },
            { h: 16, dur: 1.3 },
          ].map((bar, idx) => {
            const x = 77 + idx * 9.5;
            const y = 22 - bar.h / 2;
            return (
              <motion.rect
                key={x}
                x={x}
                y={y}
                width="4"
                height={bar.h}
                rx="1.5"
                className="sch-dot-active"
                animate={ambient ? { scaleY: [0.55, 1.15, 0.55] } : undefined}
                transition={{
                  duration: bar.dur,
                  delay: idx * 0.14,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${x + 2}px 22px` }}
              />
            );
          })}
        </svg>
      );

    default:
      // Text-Summarizer: Dense Multi-Line Text -> T5 Attention Funnel -> Compact Summary
      return (
        <svg viewBox="0 0 144 44" className="schematic-svg" aria-hidden="true">
          {[10, 16, 22, 28, 34].map((y, idx) => (
            <motion.line
              key={y}
              x1="6"
              y1={y}
              x2={idx % 2 === 0 ? 40 : 34}
              y2={y}
              className="sch-line-muted"
              animate={ambient ? { opacity: [0.45, 1, 0.45] } : undefined}
              transition={{
                duration: 2.5,
                delay: idx * 0.22,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <path d="M 43 11 L 72 22 M 43 22 L 72 22 M 43 33 L 72 22" className="sch-line-soft" />
          <path d="M 80 22 L 104 22" className="sch-line-soft" />

          {ambient && (
            <>
              <SignalPacket cx={[44, 72]} cy={[11, 22]} duration={1.9} />
              <SignalPacket cx={[44, 72]} cy={[33, 22]} duration={1.9} delay={0.35} />
              <SignalPacket cx={[76, 102]} cy={[22, 22]} duration={1.7} delay={0.95} />
            </>
          )}

          <motion.polygon
            points="72,15 79,22 72,29 65,22"
            className="sch-box-accent"
            animate={ambient ? { scale: [0.95, 1.15, 0.95] } : undefined}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '72px 22px' }}
          />

          <rect x="105" y="11" width="33" height="22" rx="2.5" className="sch-box-accent" />
          <motion.line
            x1="112"
            y1="19"
            x2="131"
            y2="19"
            className="sch-signal"
            animate={ambient ? { opacity: [0.55, 1, 0.55] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.line
            x1="112"
            y1="25"
            x2="125"
            y2="25"
            className="sch-signal"
            animate={ambient ? { opacity: [0.55, 1, 0.55] } : undefined}
            transition={{ duration: 2.2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );
  }
}
