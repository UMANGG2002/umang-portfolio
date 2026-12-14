import { useEffect, useRef, useState } from "react";
import {
  profile,
  stats,
  experience,
  projects,
  skillGroups,
  education,
} from "./data.js";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "Agentic AI Systems",
  "LLM Orchestration",
  "RAG Pipelines",
  "GenAI Products",
  "Production ML",
];

/* ---------- hooks ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useTyping(words) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wi];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === current) delay = 1600;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWi((i) => (i + 1) % words.length);
      } else {
        setText(
          deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, wi, words]);

  return text;
}

function useCursorGlow() {
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");
    if (!glow || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      const card = e.target.closest && e.target.closest(".project");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
}

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ---------- small components ---------- */

function Icon({ name }) {
  const paths = {
    mail: "M4 6h16v12H4z M4 7l8 6 8-6",
    linkedin:
      "M6 9v9M6 5.5v.01M10 18v-9m0 4c0-2.5 1.5-4 3.5-4S17 11.5 17 13v5",
    github:
      "M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.3 1.3a11.3 11.3 0 0 0-6 0C6.9 2.4 5.9 2.7 5.9 2.7a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.5 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
    arrow: "M5 12h14M13 6l6 6-6 6",
    pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    phone:
      "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  };
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

function JobProject({ project }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`jp ${open ? "open" : ""}`}>
      <button className="jp-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="jp-name">{project.name}</span>
        <span className="jp-toggle" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      <div className="jp-body">
        <div className="chips jp-stack">
          {project.stack.map((s) => (
            <span className="chip" key={s}>{s}</span>
          ))}
        </div>
        <ul>
          {project.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}

/* ---------- App ---------- */

export default function App() {
  useReveal();
  useCursorGlow();
  const typed = useTyping(ROLES);
  const scrolled = useScrolled();
  const active = useActiveSection(NAV.map((n) => n.id));
  const [menuOpen, setMenuOpen] = useState(false);
  const year = useRef(new Date().getFullYear()).current;

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="bg-mesh" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div id="cursor-glow" className="cursor-glow" aria-hidden="true" />

      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="#top" className="logo" onClick={closeMenu}>
            <span className="logo-mark">UB</span>
            <span className="logo-text">umang.ai</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={active === n.id ? "active" : ""}
                onClick={closeMenu}
              >
                {n.label}
              </a>
            ))}
            <a className="btn btn-small nav-cta" href={`mailto:${profile.email}`} onClick={closeMenu}>
              Hire me
            </a>
          </nav>

          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="status-pill reveal">
                <span className="dot" /> {profile.resumeNote}
              </div>
              <h1 className="reveal">
                Hi, I'm <span className="gradient-text">{profile.name.split(" ")[0]}</span>.
                <br />
                <span className="hero-sub">{profile.headline}</span>
              </h1>
              <p className="typing reveal">
                <span className="mono muted">{">"}</span> building{" "}
                <span className="accent-text">{typed}</span>
                <span className="caret" />
              </p>
              <p className="lead reveal">{profile.summary}</p>
              <div className="hero-cta reveal">
                <a className="btn btn-primary" href="#projects">
                  View projects <Icon name="arrow" />
                </a>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                  <Icon name="mail" /> Get in touch
                </a>
              </div>
              <div className="socials reveal">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Icon name="linkedin" />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Icon name="github" />
                </a>
                <span className="loc">
                  <Icon name="pin" /> {profile.location}
                </span>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="orb">
                <div className="orb-ring r1" />
                <div className="orb-ring r2" />
                <div className="orb-core">
                  <span className="mono">agent.run()</span>
                  <span className="mono dim">→ pause · resume · recover</span>
                </div>
              </div>
              <div className="float-card fc1">
                <span className="fc-label">Clip ranking</span>
                <strong>73%</strong>
                <span className="fc-sub">human approval</span>
              </div>
              <div className="float-card fc2">
                <span className="fc-label">Category F1</span>
                <strong>93.9%</strong>
                <span className="fc-sub">BERT multi-task</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about" eyebrow="01 — About" title="Engineering AI that ships.">
          <div className="about-grid">
            <p className="reveal about-text">
              I design and build production-grade GenAI, agentic AI and backend
              systems: from LLM orchestration layers and MCP tool surfaces to
              distributed video pipelines processing around 5K videos an hour.
              I care about evaluation, observability and cost as much as the
              model itself.
            </p>
            <div className="stats">
              {stats.map((s, i) => (
                <div className="stat glass reveal" key={s.label} style={{ transitionDelay: `${i * 80}ms` }}>
                  <strong className="gradient-text">{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" eyebrow="02 — Experience" title="Where I've built.">
          <ol className="timeline">
            {experience.map((job) => (
              <li className="timeline-item reveal" key={job.role + job.company}>
                <span className="node" />
                <div className="glass job">
                  <div className="job-head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="company">
                        {job.company} · <span className="muted">{job.location}</span>
                      </p>
                    </div>
                    <span className="period mono">{job.period}</span>
                  </div>
                  {job.blurb && <p className="job-blurb">{job.blurb}</p>}
                  <div className="job-projects">
                    {job.projects.map((pr) => (
                      <JobProject key={pr.name} project={pr} />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="edu reveal glass">
            <div>
              <span className="eyebrow">Education</span>
              <h3>{education.degree}</h3>
              <p className="muted">{education.school}</p>
            </div>
            <span className="period mono">{education.period}</span>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" eyebrow="03 — Projects" title="Selected work.">
          <div className="project-grid">
            {projects.map((p, i) => (
              <article
                className={`project glass reveal ${p.featured ? "featured" : ""}`}
                key={p.title}
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <div className="project-top">
                  <span className="tag">{p.tag}</span>
                  {p.featured && <span className="badge">Featured</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
                {p.link && (
                  <a className="project-link" href={p.link} target="_blank" rel="noreferrer">
                    Open live demo <Icon name="arrow" />
                  </a>
                )}
              </article>
            ))}
          </div>
          <div className="glass gh-strip reveal">
            <div>
              <h3>More on GitHub</h3>
              <p>Source, experiments and side projects live on my GitHub profile.</p>
            </div>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" /> @UMANGG2002 <Icon name="arrow" />
            </a>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" eyebrow="04 — Skills" title="Tools of the trade.">
          <div className="skill-grid">
            {skillGroups.map((g, i) => (
              <div className="glass skill-card reveal" key={g.title} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <h3>{g.title}</h3>
                <div className="chips">
                  {g.items.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" eyebrow="05 — Contact" title="Let's build something intelligent.">
          <div className="contact reveal glass">
            <p className="lead">
              Open to AI / ML engineering roles, agentic-systems work and
              GenAI product collaborations. The fastest way to reach me is email.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Icon name="mail" /> {profile.email}
              </a>
              <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <Icon name="phone" /> {profile.phone}
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> GitHub
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} {profile.name}</span>
          <span className="mono muted">Built with React + Vite</span>
        </div>
      </footer>
    </>
  );
}
