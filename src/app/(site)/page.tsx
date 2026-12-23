import type { Metadata } from "next";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Full-Stack Developer Portfolio",
  description:
    "A full-stack developer portfolio exploring thoughtful digital experiences, from front to back.",
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="star-field" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Portfolio home" data-reveal>
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>{portfolio.name.toUpperCase()}<span className="brand-sub">DEVELOPER PORTFOLIO</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation" data-reveal>
          <a href="#about"><span>01.</span> About</a>
          <a href="#work"><span>02.</span> Work</a>
          <a href="#experience"><span>03.</span> Experience</a>
        </nav>
        <a className="header-contact" href="#contact" data-reveal>Let&apos;s talk <Arrow /></a>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow" data-reveal><span className="status-dot" /> {portfolio.role.toUpperCase()} <span className="eyebrow-divider">//</span> {portfolio.experience.toUpperCase()} IN THE MAKING</p>
            <p className="hero-intro" data-reveal>Hi, I&apos;m {portfolio.name}.</p>
            <h1 id="hero-title" data-reveal>Building for<br /><em>what&apos;s next.</em></h1>
            <p className="hero-description" data-reveal>
              I turn ideas into thoughtful digital experiences, from the first
              pixel to the systems behind it.
            </p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button button-text" href="#about">A little about me <Arrow /></a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true" data-reveal>
            <div className="visual-caption visual-caption-top">COORDINATES <span>01 / 04</span></div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-node orbit-node-one" />
            <div className="orbit-node orbit-node-two" />
            <div className="planet"><div className="planet-shine" /><div className="planet-lines" /></div>
            <div className="visual-cross">+</div>
            <div className="visual-caption visual-caption-bottom"><span>ALWAYS EXPLORING</span> {portfolio.experience.toUpperCase()} OF BUILDING</div>
          </div>
          <div className="hero-bottom" data-reveal>
            <span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
            <span>DESIGNED FOR WHAT&apos;S NEXT <span className="hero-bottom-star">✦</span></span>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of focus" data-reveal>
          <div>THOUGHTFUL DESIGN <span>✦</span> CLEAN CODE <span>✦</span> CREATIVE PROBLEM SOLVING <span>✦</span> BUILT TO LAST <span>✦</span></div>
        </div>

        <section className="section-wrap content-section about-section" id="about">
          <div className="section-label" data-reveal><span>01 / THE PERSON BEHIND THE CODE</span><span className="label-line" /><span>ABOUT</span></div>
          <div className="about-grid">
            <div>
              <p className="section-kicker" data-reveal>THE SHORT VERSION</p>
              <h2 data-reveal>Curious mind.<br /><em>Builder&apos;s heart.</em></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead" data-reveal>I like making the complex feel simple.</p>
              <p data-reveal>With {portfolio.experience} of full-stack development experience, I enjoy bringing ideas to life across the entire stack. I care about the little details, the bigger picture, and building things people actually enjoy using.</p>
              <p data-reveal>From shaping an interface to connecting the systems behind it, I&apos;m always looking for a better way forward.</p>
              <a className="inline-link" href="#contact" data-reveal>More about working together <Arrow /></a>
            </div>
          </div>
          <div className="skill-grid">
            {portfolio.skills.map((skill, index) => (
              <article className="skill-card" key={skill.title} data-reveal>
                <span className="card-number">0{index + 1} / CAPABILITY</span>
                <div className="skill-card-heading"><h3>{skill.title}</h3><span aria-hidden="true">✳</span></div>
                <div className="tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section work-section" id="work">
          <div className="section-label" data-reveal><span>02 / SELECTED MISSIONS</span><span className="label-line" /><span>WORK</span></div>
          <div className="section-heading">
            <div><p className="section-kicker" data-reveal>IDEAS MADE REAL</p><h2 data-reveal>Selected <em>work.</em></h2></div>
            <p data-reveal>{portfolio.isExample ? "A few example projects to show what could live here. Replace them with your own work." : "A selection of ideas brought to life, from the first sketch to the final details."}</p>
          </div>
          <div className="project-list">
            {portfolio.projects.map((project) => (
              <article className="project-card" key={project.number} data-reveal>
                <div className={`project-art project-art-${project.number}`} aria-hidden="true">
                  <span className="art-index">PROJECT / {project.number}</span>
                  <div className="art-orbit"><div className="art-core" /></div>
                  <span className="art-symbol">✦</span>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.category}</span><span>{portfolio.isExample ? "EXAMPLE" : "PROJECT"} / {project.number}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  {project.url && <a className="inline-link project-link" href={project.url} target="_blank" rel="noopener noreferrer">View project <Arrow /></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section experience-section" id="experience">
          <div className="section-label" data-reveal><span>03 / THE JOURNEY SO FAR</span><span className="label-line" /><span>EXPERIENCE</span></div>
          <div className="experience-grid">
            <div><p className="section-kicker" data-reveal>ALWAYS EVOLVING</p><h2 data-reveal>The path<br /><em>so far.</em></h2><p className="section-aside" data-reveal>Every project is a chance to learn something new and make something better.</p></div>
            <div className="timeline">
              {portfolio.roles.map((role) => (
                <article className="timeline-item" key={role.period} data-reveal>
                  <span className="timeline-dot" aria-hidden="true" />
                  <p className="timeline-period">{role.period}</p>
                  <h3>{role.title}</h3>
                  <p className="timeline-company">{role.company}</p>
                  <p>{role.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section contact-section" id="contact">
          <div className="section-label" data-reveal><span>04 / OPEN A CHANNEL</span><span className="label-line" /><span>CONTACT</span></div>
          <div className="contact-card" data-reveal>
            <div className="contact-glow" aria-hidden="true" />
            <p className="section-kicker">HAVE AN IDEA?</p>
            <h2>Let&apos;s make<br /><em>something great.</em></h2>
            <p>{portfolio.email ? "Good things start with a conversation. Get in touch and let’s create something together." : "Good things start with a conversation. Add your contact details to make it easy to get in touch."}</p>
            {portfolio.email ? (
              <a className="button button-primary" href={`mailto:${portfolio.email}`}>Say hello <Arrow /></a>
            ) : (
              <span className="contact-placeholder">CONTACT DETAILS COMING SOON <span aria-hidden="true">↗</span></span>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <div data-reveal><a className="footer-brand" href="#top">{portfolio.name} <span>✦</span></a><p>Thoughtfully built, from here to wherever&apos;s next.</p></div>
        <div className="footer-links" data-reveal>
          {portfolio.github && <a href={portfolio.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}
          {portfolio.linkedin && <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>}
          <a href="#top">Back to top ↑</a>
        </div>
        <p className="footer-note" data-reveal>{portfolio.isExample ? "EXAMPLE CONTENT · MAKE IT YOURS" : "BUILT WITH CURIOSITY · MADE FOR WHAT'S NEXT"}</p>
      </footer>
    </div>
  );
}
