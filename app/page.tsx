import { profile } from "@/data/profile";

// Person schema helps Google show your name, role and links correctly.
function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: profile.location },
    sameAs: profile.socials.map((s) => s.href),
    knowsAbout: profile.skills.flatMap((g) => g.items),
  };
}

// External links: open in new tab safely (noopener prevents tab-nabbing).
function ExtLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  const p = profile;
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is safe here: data comes from our own static file, and
        // we escape "<" so a value can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip">Skip to content</a>

      <header className="nav wrap">
        <a href="#top" className="brand" aria-label={`${p.name} home`}>
          {p.initials}
        </a>
        <nav aria-label="Main">
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            {p.experience.length > 0 && <li><a href="#experience">Experience</a></li>}
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero wrap">
          <div className="avatar" aria-hidden="true">{p.initials}</div>
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>{p.name}</h1>
          <p className="role">{p.title} · {p.location}</p>
          <p className="tagline">{p.tagline}</p>
          <div className="cta">
            <a className="btn primary" href="#contact">Hire me</a>
            <a className="btn" href="#projects">See projects</a>
            {p.resumeUrl && <ExtLink className="btn" href={p.resumeUrl}>Resume</ExtLink>}
          </div>
        </section>

        <section id="about" className="wrap section" aria-labelledby="about-h">
          <h2 id="about-h">About</h2>
          {p.about.map((para) => <p key={para} className="lead">{para}</p>)}
          <div className="skills">
            {p.skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap section" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          <ul className="grid">
            {p.projects.map((pr) => (
              <li key={pr.title} className="card">
                <h3>{pr.title}</h3>
                <p>{pr.description}</p>
                <ul className="chips small" aria-label="Tech used">
                  {pr.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="card-links">
                  {pr.live && <ExtLink href={pr.live}>Live ↗<span className="sr"> {pr.title}</span></ExtLink>}
                  {pr.repo && <ExtLink href={pr.repo}>Code ↗<span className="sr"> {pr.title}</span></ExtLink>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        {p.experience.length > 0 && (
          <section id="experience" className="wrap section" aria-labelledby="exp-h">
            <h2 id="exp-h">Experience</h2>
            <ol className="timeline">
              {p.experience.map((e) => (
                <li key={`${e.company}-${e.period}`}>
                  <div className="when">{e.period}</div>
                  <h3>{e.role} <span>@ {e.company}</span></h3>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section id="contact" className="wrap section contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Let&apos;s work together</h2>
          <p className="lead">Have a project or an opening? My inbox is open.</p>
          <a className="btn primary big" href={`mailto:${p.email}`}>{p.email}</a>
          <ul className="socials">
            {p.socials.map((s) => <li key={s.href}><ExtLink href={s.href}>{s.label}</ExtLink></li>)}
          </ul>
        </section>
      </main>

      <footer className="wrap footer">
        <p>© {new Date().getFullYear()} {p.name}</p>
        {p.showCredit && (
          <p>
            Template by{" "}
            <ExtLink href="https://www.youtube.com/@devjugaad">Dev Jugaad</ExtLink>
          </p>
        )}
      </footer>
    </>
  );
}
