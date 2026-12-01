import { useEffect, useState } from "react";
import { site, summary, skills, experiences, pathway, references } from "./content.js";
import { Geo, Divider } from "./Geometry.jsx";

const GEO = {
  armin: ["flange", "geo--top"],
  flores: ["linkage", "geo--bottom geo--sink"],
  vex: ["pulleys", "geo--bottom geo--sink"],
};

// Feeds scroll progress into CSS: --page-p on <html> for the progress bar,
// and --p (0 to 1) on every [data-geo] element as it travels up the screen.
function useScrollVars() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--page-p", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      document.querySelectorAll("[data-geo]").forEach((el) => {
        if (reduce) {
          el.style.setProperty("--p", "1");
          return;
        }
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75 + r.height * 0.4)));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
}

// Adds "is-visible" to any [data-reveal] element once it scrolls into view.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Figure({ project, active, setActive }) {
  const { image, callouts } = project;
  return (
    <figure className={`figure ${image.wide ? "figure--wide" : ""}`} data-reveal>
      <div className="figure__stage">
        <img src={image.src} alt={image.alt} />
        <svg className="leaders" aria-hidden="true">
          {callouts.map((c, i) => {
            const lx = c.lx ?? c.x;
            const ly = c.ly ?? c.y;
            const isActive = active === i;
            return (
              <g key={i} className={isActive ? "is-active" : ""}>
                <line className="leaders__halo" pathLength="1" style={{ "--i": i }} x1={`${lx}%`} y1={`${ly}%`} x2={`${c.x}%`} y2={`${c.y}%`} />
                <line
                  className="leaders__line"
                  pathLength="1"
                  style={{ "--i": i }}
                  x1={`${lx}%`}
                  y1={`${ly}%`}
                  x2={`${c.x}%`}
                  y2={`${c.y}%`}
                />
              </g>
            );
          })}
        </svg>
        {callouts.map((c, i) => (
          <button
            key={i}
            type="button"
            className={`dot ${active === i ? "is-active" : ""}`}
            style={{ left: `${c.lx ?? c.x}%`, top: `${c.ly ?? c.y}%`, "--i": i }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={`${i + 1}: ${c.label}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </figure>
  );
}


function SectionHead({ id, children }) {
  return (
    <div className="project__head section__head" data-reveal>
      <h2 id={id}>
        <span className="wipe">{children}</span>
      </h2>
    </div>
  );
}

const SECTIONS = [
  ["summary", "Executive summary"],
  ["skills", "Technical skills"],
  ["experiences", "Experiences and projects"],
  ["pathway", "NASA career pathway"],
  ["resume", "Resume"],
  ["references", "References"],
];

function Summary() {
  return (
    <section className="about" id="summary" aria-labelledby="summary-title">
      <div className="wrap about__inner" data-reveal>
        <img className="about__photo" src={summary.photo.src} alt={summary.photo.alt} />
        <div className="about__text">
          <h2 id="summary-title">Executive summary</h2>
          {summary.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="titleblock about__facts">
          {summary.facts.map(([k, v]) => (
            <div key={k} className={Array.isArray(v) ? "is-wide" : undefined}>
              <dt>{k}</dt>
              <dd>
                {Array.isArray(v) ? (
                  <ul className="facts__list">
                    {v.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  v
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <SectionHead id="skills-title">Technical skills</SectionHead>
      <ol className="ncas-skills" data-reveal>
        {skills.map((s) => (
          <li key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.built}</p>
            <p className="ncas-nasa">{s.nasa}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience({ exp, n }) {
  const [active, setActive] = useState(null);
  return (
    <section className="project ncas-exp" id={exp.id} aria-labelledby={`${exp.id}-title`}>
      {GEO[exp.id] && <Geo kind={GEO[exp.id][0]} className={GEO[exp.id][1]} />}
      <div className="project__head" data-reveal>
        <p className="ncas-exp__num">Experience {n}</p>
        <h3 id={`${exp.id}-title`} className="ncas-exp__title">
          <span className="wipe">{exp.title}</span>
        </h3>
        <p className="ncas-exp__meta">
          {exp.org} <span aria-hidden="true">·</span> {exp.when}
        </p>
      </div>

      {exp.image ? (
        <div className="project__body project__body--wide">
          <Figure project={exp} active={active} setActive={setActive} />
          <div className="project__text" data-reveal>
            <ol className="callouts" onMouseLeave={() => setActive(null)}>
              {exp.callouts.map((c, i) => (
                <li key={i} className={active === i ? "is-active" : ""} style={{ "--i": i }} onMouseEnter={() => setActive(i)}>
                  <span className="callouts__num">{i + 1}</span>
                  <span>{c.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}

      <div className="ncas-exp__text" data-reveal>
        <div>
          <h4>What I did</h4>
          <p>{exp.description}</p>
        </div>
        <div className="ncas-align">
          <h4>NASA alignment</h4>
          <p>{exp.alignment}</p>
        </div>
      </div>

      {exp.photos?.length > 0 && (
        <div className="presented" data-reveal>
          <div className="presented__grid">
            {exp.photos.map((item, i) => (
              <figure key={item.src} className="presented__item" style={{ "--i": i }}>
                <img src={item.src} alt={item.alt} />
                <figcaption>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Pathway() {
  return (
    <section className="section" id="pathway" aria-labelledby="pathway-title">
      <Divider />
      <SectionHead id="pathway-title">NASA career pathway</SectionHead>
      <ol className="ncas-path" data-reveal>
        {pathway.map((p) => (
          <li key={p.when}>
            <span className="ncas-path__when">{p.when}</span>
            <p>{p.what}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Resume() {
  return (
    <section className="section" id="resume" aria-labelledby="resume-title">
      <Divider />
      <SectionHead id="resume-title">Resume</SectionHead>
      <figure className="ncas-resume" data-reveal>
        <img src={site.resumeImage} alt="One-page resume of Tyler Rydell" />
        <figcaption>
          <a href={site.resume} target="_blank" rel="noreferrer">Open the resume as a PDF</a>
        </figcaption>
      </figure>
    </section>
  );
}

function References() {
  return (
    <section className="section" id="references" aria-labelledby="references-title">
      <Divider />
      <SectionHead id="references-title">References</SectionHead>
      <ol className="ncas-refs" data-reveal>
        {references.map((r) => (
          <li key={r.url}>
            {r.text} <a href={r.url} target="_blank" rel="noreferrer">{r.url}</a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function App() {
  useReveal();
  useScrollVars();
  const links = [
    site.email && { href: `mailto:${site.email}`, label: "Email" },
    site.linkedin && { href: site.linkedin, label: "LinkedIn" },
    site.github && { href: site.github, label: "GitHub" },
  ].filter(Boolean);

  return (
    <>
      <a className="skip" href="#summary">Skip to content</a>
      <div className="progress" aria-hidden="true" />

      <header className="hero">
        <Geo kind="compass" className="geo--hero" />
        <div className="wrap">
          <h1 className="hero__name" aria-label={site.name}>
            {site.name.split(" ").map((word, w) => (
              <span key={w} className="hero__word" aria-hidden="true">
                {word.split("").map((ch, i) => (
                  <span key={i} className="hero__char" style={{ "--i": w * 6 + i }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="ncas-tagline">{site.tagline}</p>
          <p className="ncas-career">{site.career}</p>
          <nav className="hero__index" aria-labelledby="section-list-title">
            <h2 id="section-list-title" className="hero__index-title">Contents</h2>
            <ul>
              {SECTIONS.map(([id, label], i) => (
                <li key={id} style={{ "--i": i }}>
                  <a href={`#${id}`}>
                    <span className="hero__index-name">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <Summary />

      <main className="wrap">
        <Skills />
        <section className="section" id="experiences" aria-labelledby="experiences-title">
          <Divider />
          <SectionHead id="experiences-title">Experiences and projects</SectionHead>
          {experiences.map((e, i) => (
            <div key={e.id}>
              {i > 0 && <Divider />}
              <Experience exp={e} n={i + 1} />
            </div>
          ))}
        </section>
        <Pathway />
        <Resume />
        <References />
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <p className="footer__lead">{site.footer}</p>
          <ul className="footer__links">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
