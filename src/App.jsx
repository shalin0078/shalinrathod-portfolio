import { useState, useEffect, useRef } from "react";

const ROLES = [
  "Entrepreneur",
  "Full Stack Developer",
  "AI/ML Engineer",
  "IoT Innovator",
  "Algorithmic Trader",
];

const PROJECTS = [
  {
    title: "SmartEdge IoT Platform",
    tag: "Deeptech / IoT",
    color: "#7C3AED",
    desc: "Real-time industrial monitoring platform with edge AI inference on ESP32/Raspberry Pi, cloud dashboard, anomaly detection, and remote control.",
    stack: ["ESP32", "Edge AI", "MQTT", "React", "AWS", "InfluxDB"],
  },
  {
    title: "AI Crop Disease Detector",
    tag: "AI / Computer Vision",
    color: "#059669",
    desc: "CV model identifying crop diseases from leaf images (94% accuracy), deployed on low-cost hardware with an offline-first mobile app for farmers.",
    stack: ["PyTorch", "OpenCV", "TFLite", "React Native"],
  },
  {
    title: "SaaS Analytics Dashboard",
    tag: "Full Stack",
    color: "#2563EB",
    desc: "Multi-tenant analytics platform with real-time data pipelines, role-based access control, Stripe billing, and interactive dashboards.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Docker"],
  },
  {
    title: "Algorithmic Trading System",
    tag: "Quant / Trading",
    color: "#D97706",
    desc: "Automated trading system with custom backtesting engine, strategy optimization, real-time execution, and performance monitoring across multiple asset classes.",
    stack: ["Python", "pandas", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Predictive Maintenance System",
    tag: "IoT / AI",
    color: "#DC2626",
    desc: "End-to-end predictive maintenance solution collecting vibration and temperature sensor data, running ML models at the edge, alerting before equipment failure.",
    stack: ["Raspberry Pi", "Python", "TensorFlow", "Grafana", "InfluxDB"],
  },
  {
    title: "Full Stack Mobile App",
    tag: "Mobile / App Dev",
    color: "#7C3AED",
    desc: "Cross-platform mobile application with real-time sync, push notifications, offline support, and a Node.js backend.",
    stack: ["React Native", "Firebase", "Node.js", "MongoDB"],
  },
];

const SKILLS = [
  {
    cat: "AI & Machine Learning",
    color: "#7C3AED",
    tags: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "LangChain", "OpenCV", "NLP", "Computer Vision"],
  },
  {
    cat: "Full Stack Web",
    color: "#2563EB",
    tags: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL", "TypeScript"],
  },
  {
    cat: "Mobile & App Dev",
    color: "#059669",
    tags: ["React Native", "Flutter", "Firebase", "Expo"],
  },
  {
    cat: "IoT & Deeptech",
    color: "#DC2626",
    tags: ["Arduino", "Raspberry Pi", "ESP32", "MQTT", "Edge AI", "Embedded C", "LoRa/LoRaWAN", "Sensor Integration"],
  },
  {
    cat: "Trading & Quant",
    color: "#D97706",
    tags: ["Algorithmic Trading", "Python (pandas, numpy)", "Backtesting", "Technical Analysis", "Risk Management", "Market Data APIs"],
  },
];

const ABOUT_CARDS = [
  { title: "Deeptech Founder", color: "#7C3AED", desc: "IoT startup building smart industrial systems that bridge physical infrastructure with intelligent software." },
  { title: "AI / ML Engineer", color: "#2563EB", desc: "Deploying machine learning models from cloud infrastructure down to edge hardware with real-world constraints." },
  { title: "Full Stack Developer", color: "#059669", desc: "End-to-end web and mobile product development — from database schema to polished user interfaces." },
  { title: "Algorithmic Trader", color: "#D97706", desc: "Systematic trading strategies, quantitative analysis, and market research across multiple asset classes." },
];

function useTypewriter(words) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [typing, setTyping] = useState(true);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout;
    if (typing) {
      if (charIdx < word.length) {
        timeout = setTimeout(() => setCharIdx((c) => c + 1), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx((c) => c - 1), 45);
      } else {
        setWordIdx((i) => (i + 1) % words.length);
        setTyping(true);
      }
    }
    setDisplay(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, typing, wordIdx, words]);

  return display;
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, children, style }) {
  const [ref, visible] = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      style={{
        padding: "80px 5%",
        maxWidth: 1200,
        margin: "0 auto",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

function SectionLabel({ text }) {
  return (
    <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#7C3AED", fontWeight: 600, marginBottom: 10 }}>
      {text}
    </p>
  );
}

function Tag({ text, bg = "#EDE9FE", color = "#7C3AED" }) {
  return (
    <span style={{ background: bg, color, fontSize: 12, fontWeight: 500, padding: "4px 10px", borderRadius: 20, display: "inline-block" }}>
      {text}
    </span>
  );
}

const SEO_META = [
  { name: "description", content: "Shalin Rathod is a deeptech entrepreneur, AI/ML engineer, full stack developer, and algorithmic trader based in Vadodara, India. Founder of an IoT startup building intelligent industrial systems." },
  { name: "keywords", content: "Shalin Rathod, IoT startup founder India, full stack developer Vadodara, AI ML engineer Gujarat, deeptech entrepreneur India, algorithmic trader developer, React developer India" },
  { property: "og:title", content: "Shalin Rathod — Entrepreneur, Full Stack Developer & IoT Founder | Vadodara" },
  { property: "og:description", content: "Deeptech entrepreneur, AI/ML engineer, full stack developer, and algorithmic trader based in Vadodara, India." },
  { property: "og:image", content: "https://shalinrathod.com/photo.jpg" },
  { property: "og:type", content: "website" },
  { property: "og:url", content: "https://shalinrathod.com" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: "Shalin Rathod — Entrepreneur, Full Stack Developer & IoT Founder" },
  { name: "twitter:description", content: "Deeptech entrepreneur, AI/ML engineer, full stack developer, and algorithmic trader based in Vadodara, India." },
  { name: "twitter:image", content: "https://shalinrathod.com/photo.jpg" },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shalin Rathod",
  url: "https://shalinrathod.com",
  email: "shalinrathod02@gmail.com",
  jobTitle: "Entrepreneur & Deeptech Founder",
  description: "Deeptech entrepreneur, AI/ML engineer, full stack developer, and algorithmic trader based in Vadodara, India.",
  image: "https://shalinrathod.com/photo.jpg",
  address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "Gujarat", addressCountry: "IN" },
  sameAs: [
    "https://github.com/shalin0078",
    "https://www.linkedin.com/in/shalin-rathod-301400305/",
    "https://www.instagram.com/shalin_rathod_",
  ],
};

export default function App() {
  const role = useTypewriter(ROLES);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    // Meta tags
    document.title = "Shalin Rathod — Entrepreneur, Full Stack Developer & IoT Founder | Vadodara";
    SEO_META.forEach(({ name, property, content }) => {
      const el = document.createElement("meta");
      if (name) el.setAttribute("name", name);
      if (property) el.setAttribute("property", property);
      el.setAttribute("content", content);
      document.head.appendChild(el);
    });
    // JSON-LD
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(JSON_LD);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 80);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = ["home", "about", "skills", "projects", "contact"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #F8F7FF; font-family: 'Space Mono', monospace; color: #6B7280; }
        h1, h2, h3, h4 { font-family: 'Playfair Display', serif; color: #1a1a2e; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .float { animation: float 4s ease-in-out infinite; }
        .cursor { display:inline-block; width:2px; height:1.1em; background:#7C3AED; margin-left:2px; vertical-align:middle; animation:blink 1s step-end infinite; }
        .btn-primary { background:#7C3AED; color:#fff; border:none; padding:13px 28px; border-radius:10px; font-family:'Space Mono',monospace; font-size:13px; font-weight:700; cursor:pointer; transition:transform 0.2s,box-shadow 0.2s; }
        .btn-primary:hover { transform:translateY(-3px); box-shadow:0 10px 30px rgba(124,58,237,0.3); }
        .btn-outline { background:transparent; color:#7C3AED; border:1.5px solid #7C3AED; padding:13px 28px; border-radius:10px; font-family:'Space Mono',monospace; font-size:13px; font-weight:700; cursor:pointer; transition:transform 0.2s,box-shadow 0.2s; }
        .btn-outline:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(124,58,237,0.15); }
        .project-card { background:#fff; border:1.5px solid #EDE9FE; border-radius:20px; overflow:hidden; transition:transform 0.25s,box-shadow 0.25s; }
        .project-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(124,58,237,0.13); }
        .nav-link { background:none; border:none; font-family:'Space Mono',monospace; font-size:13px; color:#6B7280; cursor:pointer; padding:4px 0; text-transform:capitalize; transition:color 0.2s; }
        .nav-link:hover { color:#7C3AED; }
        @media(max-width:768px){
          .hero-grid { flex-direction:column-reverse !important; text-align:center; }
          .hero-photo-wrap { margin:0 auto 32px; }
          .hero-stats { justify-content:center !important; flex-wrap:wrap; gap:16px !important; }
          .hero-btns { justify-content:center !important; }
          .about-grid { flex-direction:column !important; }
          .skills-grid { grid-template-columns:1fr !important; }
          .projects-grid { grid-template-columns:1fr !important; }
          .nav-links-desktop { display:none !important; }
          .hamburger { display:flex !important; }
        }
        @media(max-width:480px){
          .hero-photo img { width:240px !important; height:290px !important; }
          .stat-item { min-width:120px; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(248,247,255,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        boxShadow: scrolled ? "0 1px 24px rgba(124,58,237,0.08)" : "none",
        transition: "background 0.3s, box-shadow 0.3s",
        padding: "0 5%",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("home")}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 13 }}>SR</div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: "#1a1a2e" }}>Shalin Rathod</span>
          </div>

          {/* Desktop nav */}
          <div className="nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {navLinks.map((l) => (
              <button key={l} className="nav-link" onClick={() => scrollTo(l)}>{l}</button>
            ))}
            <button className="nav-link" style={{ color: "#7C3AED", fontWeight: 500 }} onClick={() => scrollTo("contact")}>Get in Touch</button>
          </div>

          {/* Hamburger */}
          <button className="hamburger" aria-label="Toggle navigation menu" onClick={() => setMenuOpen((o) => !o)} style={{ display: "none", flexDirection: "column", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            {[0, 1, 2].map((i) => <span key={i} style={{ display: "block", width: 22, height: 2, background: "#1a1a2e", borderRadius: 2 }} />)}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: "rgba(248,247,255,0.97)", backdropFilter: "blur(14px)", padding: "16px 5% 24px", display: "flex", flexDirection: "column", gap: 16, borderTop: "1px solid #EDE9FE" }}>
            {navLinks.map((l) => (
              <button key={l} className="nav-link" style={{ textAlign: "left", fontSize: 16 }} onClick={() => scrollTo(l)}>{l}</button>
            ))}
            <button className="nav-link" style={{ color: "#7C3AED", fontWeight: 500, textAlign: "left", fontSize: 16 }} onClick={() => scrollTo("contact")}>Get in Touch</button>
          </div>
        )}
      </nav>

      <main>
      <div id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 5% 60px", position: "relative", overflow: "hidden" }}>
        {/* bg blob */}
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div className="hero-grid" style={{
          maxWidth: 1200, margin: "0 auto", width: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48,
          opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          {/* Left */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 16, color: "#9CA3AF", marginBottom: 8, fontWeight: 500 }}>Hello, I'm</p>
            <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 16 }}>
              Shalin Rathod
            </h1>
            <div style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", fontWeight: 700, color: "#7C3AED", fontFamily: "'Playfair Display', serif", marginBottom: 24, minHeight: "2em", display: "flex", alignItems: "center" }}>
              {role}<span className="cursor" />
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: "#6B7280", maxWidth: 520, marginBottom: 32 }}>
              I build at the intersection of software, intelligence, and hardware. Founder of a deeptech IoT startup, I design and ship AI-powered systems, full-stack products, and algorithmic trading strategies — from embedded firmware to cloud infrastructure.
            </p>
            <div className="hero-btns" style={{ display: "flex", gap: 14, marginBottom: 40 }}>
              <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects</button>
              <button className="btn-outline" onClick={() => scrollTo("contact")}>Get in Touch</button>
            </div>
            {/* Stats */}
            <div className="hero-stats" style={{ display: "flex", gap: 32 }}>
              {[["10+", "Projects Built"], ["5+", "Tech Domains"], ["1", "Deeptech Startup"], ["3+", "Years Trading"]].map(([n, l]) => (
                <div key={l} className="stat-item" style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, fontFamily: "'Playfair Display', serif", color: "#1a1a2e", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — abstract visual */}
          <div className="hero-photo-wrap" style={{ flexShrink: 0 }}>
            <div style={{ position: "relative", width: 340, height: 400, animation: "float 4s ease-in-out infinite" }}>
              {/* Background card */}
              <div style={{ position: "absolute", inset: 0, borderRadius: 32, background: "linear-gradient(145deg, #EDE9FE, #DDD6FE)" }} />
              {/* Decorative grid of colored dots */}
              <div style={{ position: "absolute", inset: 0, borderRadius: 32, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18, padding: 40 }}>
                  {["#7C3AED","#C4B5FD","#2563EB","#7C3AED","#DDD6FE","#059669",
                    "#DDD6FE","#7C3AED","#C4B5FD","#D97706","#7C3AED","#DDD6FE",
                    "#059669","#C4B5FD","#7C3AED","#DDD6FE","#2563EB","#7C3AED",
                    "#7C3AED","#DDD6FE","#D97706","#7C3AED","#C4B5FD","#059669",
                    "#C4B5FD","#7C3AED","#DDD6FE","#2563EB","#7C3AED","#C4B5FD",
                    "#DDD6FE","#059669","#7C3AED","#C4B5FD","#DDD6FE","#7C3AED",
                  ].map((col, i) => (
                    <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: col, opacity: 0.7 }} />
                  ))}
                </div>
              </div>
              {/* Center initials badge */}
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 120, height: 120, borderRadius: "50%", background: "#7C3AED", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 40px rgba(124,58,237,0.35)" }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 36, color: "#fff", letterSpacing: -1 }}>SR</span>
              </div>
              {/* Glow ring */}
              <div style={{ position: "absolute", inset: -6, borderRadius: 38, border: "2px solid #C4B5FD", opacity: 0.6 }} />
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <div style={{ background: "#fff" }}>
        <Section id="about">
          <SectionLabel text="About" />
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-1px", marginBottom: 40 }}>Builder. Founder. Innovator.</h2>
          <div className="about-grid" style={{ display: "flex", gap: 56 }}>
            {/* Left */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {[
                "I founded a deeptech IoT startup focused on building intelligent industrial systems — bridging the gap between physical infrastructure and software-defined intelligence. From early prototypes to production deployments, I've navigated the full arc of building a hardware-software company.",
                "My technical foundation spans AI/ML, full-stack web and mobile development, and embedded systems. I work across the entire stack — training models, writing firmware, architecting cloud backends, and shipping polished user interfaces.",
                "Alongside product work, I research and operate systematic trading strategies. I build custom backtesting engines, analyze market microstructure, and deploy automated execution systems across multiple asset classes.",
                "I'm drawn to problems that sit at the boundary of disciplines — where software meets hardware, where data meets decision-making, and where engineering meets markets.",
              ].map((p, i) => (
                <p key={i} style={{ fontSize: 15, lineHeight: 1.8, color: "#6B7280", marginBottom: 18 }}>{p}</p>
              ))}
            </div>
            {/* Right */}
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              {ABOUT_CARDS.map((c) => (
                <div key={c.title} style={{ background: "#F8F7FF", border: "1.5px solid #EDE9FE", borderLeft: `4px solid ${c.color}`, borderRadius: 16, padding: "20px 22px" }}>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", marginBottom: 6 }}>{c.title}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280" }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* SKILLS */}
      <Section id="skills">
        <SectionLabel text="Expertise" />
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-1px", marginBottom: 40 }}>Skills & Technologies</h2>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {SKILLS.map((s) => (
            <div key={s.cat} style={{ background: "#fff", border: "1.5px solid #EDE9FE", borderRadius: 20, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flexShrink: 0 }} />
                <h4 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e" }}>{s.cat}</h4>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.tags.map((t) => <Tag key={t} text={t} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <div style={{ background: "#fff" }}>
        <Section id="projects">
          <SectionLabel text="Portfolio" />
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-1px", marginBottom: 40 }}>Selected Work</h2>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {PROJECTS.map((p) => (
              <div key={p.title} className="project-card">
                <div style={{ height: 5, background: p.color }} />
                <div style={{ padding: 28 }}>
                  <Tag text={p.tag} bg={`${p.color}18`} color={p.color} />
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e", margin: "12px 0 8px" }}>{p.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: "#6B7280", marginBottom: 18 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                    {p.stack.map((t) => <Tag key={t} text={t} bg="#F3F4F6" color="#374151" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      </main>

      {/* CONTACT */}
      <div id="contact" style={{ background: "linear-gradient(135deg, #7C3AED, #5B21B6)", padding: "80px 5%" }}>
        <div style={{
          maxWidth: 700, margin: "0 auto", textAlign: "center",
        }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.65)", fontWeight: 600, marginBottom: 10 }}>Contact</p>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, letterSpacing: "-1px", color: "#fff", marginBottom: 16 }}>Start a Conversation</h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.75)", marginBottom: 40 }}>
            Open to discussing projects, technical challenges, startup collaborations, or market ideas.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            {[
              { label: "Email", href: "mailto:shalinrathod02@gmail.com" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/shalin-rathod-301400305/" },
              { label: "GitHub", href: "https://github.com/shalin0078" },
              { label: "Instagram", href: "https://www.instagram.com/shalin_rathod_" },
            ].map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-block", padding: "12px 28px", border: "1.5px solid rgba(255,255,255,0.6)",
                borderRadius: 10, color: "#fff", fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 400,
                textDecoration: "none", transition: "background 0.2s, border-color 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.borderColor = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)"; }}
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#5B21B6", padding: "20px 5%", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>© 2026 Shalin Rathod</p>
      </footer>
    </>
  );
}
