import HeroSearch from "@/components/HeroSearch";
import { builds, detections, profile, skills } from "@/data/content";

export default function Home() {
  const prompt = `${profile.handle}@portfolio:~$`;

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <span className="prompt">{prompt}</span>
        <nav aria-label="Sections">
          <a href="#detections">cd detections</a>
          <a href="#builds">cd builds</a>
          <a href="#contact">cd contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <HeroSearch />
          <h1>{profile.headline}</h1>
          <p className="lede">{profile.summary}</p>
          <p className="where">
            {profile.role} at {profile.company}
          </p>
        </section>

        <section id="detections" className="block">
          <h2>
            <span className="path">~/</span>detections
          </h2>
          <p className="intro">
            Detection logic I have designed in Splunk. Open one to see how it works.
          </p>
          <ul className="rules">
            {detections.map((d) => (
              <li key={d.name}>
                <details>
                  <summary>
                    <span className="rule-name">{d.name}</span>
                    <span className="rule-tech">{d.technique}</span>
                    <span className="rule-summary">{d.summary}</span>
                  </summary>
                  <div className="rule-body">
                    <dl>
                      <dt>Data sources</dt>
                      <dd>{d.sources.join(", ")}</dd>
                      <dt>MITRE ATT&amp;CK</dt>
                      <dd>{d.technique}</dd>
                    </dl>
                    <ul className="approach">
                      {d.approach.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section id="builds" className="block">
          <h2>
            <span className="path">~/</span>builds
          </h2>
          <ul className="builds">
            {builds.map((b) => (
              <li key={b.name}>
                <h3>{b.name}</h3>
                <p>{b.summary}</p>
                <p className="stack">{b.stack.join(" / ")}</p>
                {(b.link || b.repo) && (
                  <p className="links">
                    {b.link && <a href={b.link}>Visit site</a>}
                    {b.repo && <a href={b.repo}>View code</a>}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="block">
          <h2>
            <span className="path">~/</span>toolkit
          </h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="block contact">
          <h2>
            <span className="path">~/</span>contact
          </h2>
          <p className="contact-line">
            Working on detections, a Splunk deployment, or something on the web? Get in touch.
          </p>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.github}>GitHub</a>
            </li>
            <li>
              <a href={profile.linkedin}>LinkedIn</a>
            </li>
            {profile.resume && (
              <li>
                <a href={profile.resume}>Résumé (PDF)</a>
              </li>
            )}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span className="prompt">{prompt}</span> exit
      </footer>
    </>
  );
}
