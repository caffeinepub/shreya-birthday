import { useCallback, useEffect, useRef, useState } from "react";

const MP3_URL =
  "https://s3.ustatik.com/audio.com.audio/transcoding/09/43/1840413795454309-1840413795514823-1840413805782119.mp3?X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=F0E8U41NBMMW3Y027UTJ%2F20260328%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20260328T052624Z&X-Amz-SignedHeaders=host&X-Amz-Expires=518400&X-Amz-Signature=547afd68cfe78a234bebc236a337c3352f165bb212f12e22ffe1744cddfe266b";

const HEARTS_DATA = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${((i * 7.3 + 3) % 95) + 2}%`,
  size: `${(i % 8) + 8}px`,
  opacity: ((i % 5) * 0.04 + 0.1).toFixed(2),
  duration: `${(i % 8) + 12}s`,
  delay: `${((i * 1.7) % 10).toFixed(1)}s`,
}));

function HeartsLayer() {
  return (
    <div className="hearts-layer" aria-hidden="true">
      {HEARTS_DATA.map((h) => (
        <span
          key={h.id}
          className="heart-particle"
          style={{
            left: h.left,
            fontSize: h.size,
            ["--particle-opacity" as string]: h.opacity,
            animationDuration: h.duration,
            animationDelay: h.delay,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}

function MusicButton({
  playing,
  onToggle,
}: {
  playing: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="music-btn"
      aria-label={playing ? "Pause music" : "Play music"}
      title={playing ? "Pause Saiyaara ♪" : "Play Saiyaara ♪"}
      style={{ background: "none", border: "none", cursor: "pointer" }}
    >
      <span style={{ display: "inline-block" }}>{playing ? "⏸" : "♪"}</span>
    </button>
  );
}

function useRevealRef(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return ref;
}

function RevealDiv({
  children,
  slow = false,
  className = "",
  threshold = 0.15,
  style,
}: {
  children: React.ReactNode;
  slow?: boolean;
  className?: string;
  threshold?: number;
  style?: React.CSSProperties;
}) {
  const ref = useRevealRef(threshold);
  return (
    <div
      ref={ref}
      className={`${slow ? "reveal-slow" : "reveal"} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

function RevealLine({
  children,
  delay = 0,
  large = true,
}: {
  children: React.ReactNode;
  delay?: number;
  large?: boolean;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          setTimeout(() => el.classList.add("visible"), delay);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <p
      ref={ref}
      className="reveal-line"
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: large ? "clamp(24px, 4vw, 40px)" : "clamp(16px, 2vw, 22px)",
        fontWeight: large ? 300 : 400,
        color: large ? "var(--text-primary)" : "var(--blush)",
        lineHeight: 1.6,
        marginBottom: large ? "0.5em" : 0,
        textAlign: "center",
      }}
    >
      {children}
    </p>
  );
}

const PHOTO_RED =
  "/assets/uploads/375d5e1f-176f-4f22-85b0-a6e2a4b7e724-019d32e1-9650-76cf-a30b-f7dce16dc648-1.jpeg";
const PHOTO_BLUE =
  "/assets/uploads/img_0482-019d32e1-96a5-714a-a7d3-03536525b61b-2.jpeg";
const PHOTO_WHITE =
  "/assets/uploads/13145fee-f8dd-4a40-b93a-afe1564202c3-019d32e1-971e-7139-9d29-4a77b003bc46-4.jpeg";
const VIDEO_SRC =
  "/assets/uploads/8c902df1d27a_20260326134229386_cam0-019d32e1-9b83-7200-a887-08f998b46d89-1.mp4";

const TRAITS = [
  {
    title: "Your Humor",
    desc: "You make ordinary moments funny. You don't try to be entertaining — you just are.",
  },
  {
    title: "Your Roasts",
    desc: "You roast me like it's a sport. And honestly? I never mind losing.",
  },
  {
    title: "Your Realness",
    desc: "You don't pretend. You say what you feel. That kind of honesty is rare and beautiful.",
  },
  {
    title: "The Comfort",
    desc: "Even without meeting, you've made me feel at home. That's not something everyone can do.",
  },
];

const MESSAGE_PARAS = [
  "We haven't met in person yet. And somehow, that still doesn't feel like it matters.",
  "Because in the time we've talked, laughed, and been real with each other — I've felt a kind of connection that most people spend years looking for.",
  "You make me comfortable in a way that's rare. Your energy, your humor, the way you say exactly what's on your mind — it all just feels honest. And honest people are hard to find.",
  "You roast me without a second thought. You make fun of me like you've known me forever. And somehow, that only makes me like you more.",
  "I don't just want to meet you… I want to experience your world, understand you fully, and create something real together.",
  "That's not something I say easily. But it's true.",
];

const DISTANCE_PARAS = [
  "We haven't stood in the same room yet. I haven't seen your expressions in person, or heard your laugh without a screen between us. But none of that has made this feel less real.",
  "If anything, the distance has made me more curious. What will it feel like to finally be in the same place? To talk face to face, without any delay?",
  "I think about that sometimes. And I smile.",
];

const PEAK_LINES = [
  { text: "You matter.", delay: 0 },
  { text: "More than you probably know.", delay: 200 },
  { text: "I'm grateful for every conversation.", delay: 400 },
  { text: "Every laugh. Every roast. Every real moment.", delay: 600 },
  { text: "You don't just exist in my life.", delay: 800 },
  { text: "You've made it better.", delay: 1000 },
];

const LETTER = `Shreya ❤️\n\nIf you reached here… then maybe you felt even a little bit of what I tried to say.\n\nThis isn't just something I made.\nIt's something I feel.\n\nAnd maybe one day… this will become real in the way we imagine.\n\nUntil then… I'll be here.\n\nAlways yours,\nAman 💫`;

function TraitCard({
  trait,
  index,
}: { trait: { title: string; desc: string }; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting)
          setTimeout(() => el.classList.add("visible"), index * 120);
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [index]);

  return (
    <div ref={ref} className="trait-card reveal">
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "18px",
          color: "var(--blush)",
          marginBottom: "6px",
          fontWeight: 500,
          letterSpacing: "0.04em",
        }}
      >
        {trait.title}
      </p>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          fontWeight: 300,
          margin: 0,
        }}
      >
        {trait.desc}
      </p>
    </div>
  );
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const startExperience = useCallback(() => {
    setStarted(true);
    setTimeout(() => {
      scene2Ref.current?.scrollIntoView({ behavior: "smooth" });
    }, 400);
    const audio = audioRef.current;
    if (audio) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, []);

  return (
    <div style={{ background: "var(--deep-black)", minHeight: "100vh" }}>
      {/* Hidden audio element */}
      {/* biome-ignore lint/a11y/useMediaCaption: background music, no captions needed */}
      <audio ref={audioRef} src={MP3_URL} loop preload="none" />

      <HeartsLayer />
      {started && <MusicButton playing={playing} onToggle={toggleMusic} />}

      {/* SCENE 1 — HERO */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "40px 24px",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62)), url(${PHOTO_RED})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <h1
          className="glow-text"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(40px, 8vw, 80px)",
            fontWeight: 300,
            color: "var(--text-primary)",
            lineHeight: 1.15,
            marginBottom: "20px",
            letterSpacing: "0.02em",
          }}
        >
          Happy Birthday, Shreya{" "}
          <span className="pulse-heart" style={{ color: "var(--blush)" }}>
            ❤️
          </span>
        </h1>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(14px, 2vw, 18px)",
            color: "var(--text-secondary)",
            maxWidth: "520px",
            lineHeight: 1.8,
            marginBottom: "16px",
            fontWeight: 300,
            letterSpacing: "0.02em",
          }}
        >
          Before you scroll… I made this just for you.
          <br />
          Not because I had to… but because I wanted to.
        </p>

        <button
          type="button"
          className="begin-btn"
          onClick={startExperience}
          data-ocid="hero.primary_button"
        >
          Begin ❤️
        </button>

        {started && (
          <p
            style={{
              position: "absolute",
              bottom: "32px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "var(--text-secondary)",
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              opacity: 0.5,
              margin: 0,
              whiteSpace: "nowrap",
            }}
          >
            ↓ scroll
          </p>
        )}
      </section>

      {/* SCENE 2 — EMOTIONAL MESSAGE */}
      <div
        ref={scene2Ref}
        style={{
          minHeight: "100vh",
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
        }}
      >
        <RevealDiv threshold={0.1} style={{ maxWidth: "680px", width: "100%" }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 46px)",
              fontWeight: 300,
              color: "var(--blush)",
              marginBottom: "40px",
              letterSpacing: "0.04em",
              textAlign: "center",
            }}
          >
            For You, Shreya
          </h2>
          {MESSAGE_PARAS.map((para) => (
            <p
              key={para.slice(0, 30)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(14px, 1.8vw, 17px)",
                color: para.startsWith("I don't just")
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
                lineHeight: 1.9,
                marginBottom: "24px",
                fontWeight: para.startsWith("I don't just") ? 400 : 300,
                fontStyle: para.startsWith("I don't just")
                  ? "italic"
                  : "normal",
              }}
            >
              {para}
            </p>
          ))}
        </RevealDiv>
      </div>

      {/* SCENE 3 — WHAT MAKES YOU, YOU */}
      <section
        style={{
          minHeight: "100vh",
          background: "#080808",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          <RevealDiv slow>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 300,
                color: "var(--text-primary)",
                marginBottom: "36px",
                lineHeight: 1.2,
              }}
            >
              What Makes You, <span style={{ color: "var(--blush)" }}>You</span>
            </h2>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              {TRAITS.map((trait, i) => (
                <TraitCard key={trait.title} trait={trait} index={i} />
              ))}
            </div>
          </RevealDiv>

          <RevealDiv slow>
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow:
                  "0 0 60px rgba(201,160,160,0.15), 0 0 120px rgba(201,160,160,0.06)",
                border: "1px solid rgba(201,160,160,0.2)",
              }}
            >
              <img
                src={PHOTO_BLUE}
                alt="Shreya"
                style={{
                  width: "100%",
                  display: "block",
                  objectFit: "cover",
                  maxHeight: "520px",
                }}
              />
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* SCENE 4 — A PROMISE */}
      <section
        style={{
          minHeight: "100vh",
          background: "#050505",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <RevealDiv slow threshold={0.15}>
          <div style={{ maxWidth: "680px", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at center, rgba(201,160,160,0.1) 0%, transparent 70%)",
                pointerEvents: "none",
                borderRadius: "24px",
              }}
            />
            <p
              className="glow-text-soft"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(22px, 4vw, 38px)",
                fontStyle: "italic",
                fontWeight: 300,
                color: "var(--text-primary)",
                lineHeight: 1.55,
                marginBottom: "32px",
                letterSpacing: "0.02em",
              }}
            >
              "Mai aapko tempo stand nahi,
              <br />
              aapke ghar pe chodunga"
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(13px, 1.6vw, 16px)",
                color: "var(--blush)",
                lineHeight: 1.85,
                fontWeight: 300,
                maxWidth: "480px",
                margin: "0 auto",
              }}
            >
              That's not just a line. That's a promise.
              <br />
              Because when the day comes, I'll make sure you get home safe — no
              matter what.
              <br />
              That's how much I care.
            </p>
          </div>
        </RevealDiv>
      </section>

      {/* SCENE 5 — THE DISTANCE (VIDEO BG) */}
      <section
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <video
          src={VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.68)",
            zIndex: 1,
          }}
        />

        <RevealDiv
          slow
          threshold={0.15}
          style={{ position: "relative", zIndex: 2, maxWidth: "620px" }}
        >
          <h2
            className="glow-text-soft"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 300,
              color: "var(--text-primary)",
              marginBottom: "28px",
              letterSpacing: "0.04em",
            }}
          >
            Miles Apart, Yet Here
          </h2>
          {DISTANCE_PARAS.map((para) => (
            <p
              key={para.slice(0, 30)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(14px, 1.8vw, 16px)",
                color: para.startsWith("I think")
                  ? "var(--blush)"
                  : "var(--text-secondary)",
                lineHeight: 1.9,
                marginBottom: "20px",
                fontWeight: 300,
                fontStyle: para.startsWith("I think") ? "italic" : "normal",
              }}
            >
              {para}
            </p>
          ))}
        </RevealDiv>
      </section>

      {/* SCENE 6 — EMOTIONAL PEAK */}
      <section
        style={{
          minHeight: "100vh",
          background: "#000000",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {PEAK_LINES.map((line) => (
            <RevealLine key={line.text} delay={line.delay} large>
              {line.text}
            </RevealLine>
          ))}
          <div style={{ marginTop: "40px" }}>
            <RevealLine delay={1200} large={false}>
              And that's rare. Truly rare.
            </RevealLine>
          </div>
        </div>
      </section>

      {/* SCENE 7 — THE LETTER */}
      <section
        style={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${PHOTO_WHITE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(4px) brightness(0.28)",
            transform: "scale(1.06)",
            zIndex: 0,
          }}
        />

        <RevealDiv
          slow
          threshold={0.1}
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            className="frosted-card"
            style={{
              maxWidth: "580px",
              width: "100%",
              padding: "clamp(32px, 5vw, 56px)",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(16px, 2.2vw, 22px)",
                fontWeight: 300,
                color: "var(--text-primary)",
                lineHeight: 2,
                whiteSpace: "pre-line",
                margin: 0,
              }}
            >
              {LETTER}
            </p>
            <p
              style={{
                marginTop: "36px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "var(--blush)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                opacity: 0.8,
                marginBottom: 0,
              }}
            >
              Made with love, just for you.
            </p>
          </div>
        </RevealDiv>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#050505",
          padding: "28px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(201,160,160,0.08)",
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            color: "rgba(160,128,128,0.5)",
            letterSpacing: "0.06em",
            margin: 0,
          }}
        >
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            Built with ❤️ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
