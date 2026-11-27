import { useEffect, useState } from 'react';
import profilePhoto from '../assets/korra-lalitha.jpg';

// Navbar owns the open/closed state of its mobile menu.
export function Navbar({ data, theme, onThemeToggle, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#hero" aria-label={`${data.name}, home`} onClick={() => setMenuOpen(false)}>
          {data.initials}<span>.</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen((open) => !open)}>
          <span className="sr-only">Toggle navigation</span><span className="menu-icon" aria-hidden="true" />
        </button>
        <button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={onThemeToggle}>
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        </button>
        <ul className={`nav-links${menuOpen ? ' is-open' : ''}`} id="nav-links">
          {data.navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

// Hero types through the role strings supplied by portfolioData.
export function Hero({ data }) {
  const [role, setRole] = useState(data.roles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let roleIndex = 0;
    let characterIndex = data.roles[0].length;
    let deleting = true;
    let timer;

    function typeCharacter() {
      if (deleting) {
        characterIndex -= 1;
        setRole(data.roles[roleIndex].slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % data.roles.length;
          timer = window.setTimeout(typeCharacter, 350);
          return;
        }
      } else {
        characterIndex += 1;
        setRole(data.roles[roleIndex].slice(0, characterIndex));
        if (characterIndex === data.roles[roleIndex].length) {
          deleting = true;
          timer = window.setTimeout(typeCharacter, 1300);
          return;
        }
      }
      timer = window.setTimeout(typeCharacter, deleting ? 45 : 85);
    }

    timer = window.setTimeout(typeCharacter, 1500);
    return () => window.clearTimeout(timer);
  }, [data.roles]);

  return (
    <section className="hero section reveal" id="hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="eyebrow">{data.greeting}</p>
          <h1 id="hero-title">{data.firstName} <span>{data.lastName}</span></h1>
          <p className="hero-role" aria-label={data.roles.join(', ')}><span aria-hidden="true">{role}</span><span className="typing-cursor" aria-hidden="true" /></p>
          <p className="hero-intro">{data.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{data.primaryAction} <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#contact">{data.secondaryAction} <span aria-hidden="true">→</span></a>
            <a className="button button-outline" href={data.resumeUrl} download="Korra-Lalitha-Resume.pdf">
              {data.resumeAction}<span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className="hero-photo-frame">
          <img src={profilePhoto} alt={data.photoAlt} width="1280" height="1280" fetchPriority="high" />
        </figure>
      </div>
      <div className="hero-mark" aria-hidden="true">{data.initials}</div>
    </section>
  );
}

export function About({ data }) {
  return (
    <section className="section reveal" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div><p className="eyebrow">{data.eyebrow}</p><h2 id="about-title">{data.title}<br /><span className="accent-text">{data.highlight}</span></h2></div>
        <div className="about-copy">{data.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
    </section>
  );
}

export function Skills({ data }) {
  return (
    <section className="section section-muted reveal" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <p className="eyebrow">{data.eyebrow}</p><h2 id="skills-title">{data.title}</h2>
        <ul className="skill-list" aria-label={data.title}>{data.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </div>
    </section>
  );
}

export function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.featured ? ' project-card-featured' : ''}`}>
      <div className="project-number">{project.number} / {project.type}</div>
      <h3>{project.title}</h3>
      {project.problem && <p className="project-detail"><strong>Problem:</strong> {project.problem}</p>}
      {project.solution && <p className="project-detail"><strong>Solution:</strong> {project.solution}</p>}
      {project.features && (
        <div className="project-features">
          <h4>Key features</h4>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
      )}
      {project.description && <p>{project.description}</p>}
      <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      {project.featured ? (
        <div className="project-actions">
          {project.demoLink ? (
            <a className="button button-primary" href={project.demoLink} target="_blank" rel="noreferrer">Live Demo <span aria-hidden="true">↗</span></a>
          ) : (
            <button className="button button-secondary" type="button" disabled title="Add a deployed demo URL in portfolioData.js">Live Demo</button>
          )}
          <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      ) : (project.github || project.link) && (
        <a className="project-link" href={project.github || project.link} target={project.github ? '_blank' : undefined} rel={project.github ? 'noreferrer' : undefined}>
          {project.github ? 'GitHub' : 'View project'} <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  );
}

export function Projects({ data }) {
  return (
    <section className="section reveal" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">{data.eyebrow}</p><h2 id="projects-title">{data.title}</h2></div><p className="section-note">{data.note}</p>
        </div>
        <div className="project-grid">{data.items.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      </div>
    </section>
  );
}

export function Education({ data }) {
  return (
    <section className="section section-muted reveal" id="education" aria-labelledby="education-title">
      <div className="container">
        <p className="eyebrow">{data.eyebrow}</p><h2 id="education-title">{data.title}</h2>
        {data.items.length ? (
          <div className="education-list">{data.items.map((item) => (
            <article className="education-card" key={`${item.institution}-${item.period}`}>
              <p className="education-period">{item.period}</p><h3>{item.qualification}</h3><p>{item.institution}</p>
              {item.details && <p>{item.details}</p>}
            </article>
          ))}</div>
        ) : <p className="section-note">{data.note}</p>}
        {data.certificates?.length > 0 && (
          <ul className="certificate-links" aria-label="Certificates">
            {data.certificates.map((certificate) => (
              <li key={certificate.url}>
                <a className="button button-outline" href={certificate.url} download={certificate.fileName}>
                  {certificate.label} <span aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Contact({ data }) {
  return (
    <section className="section contact-section reveal" id="contact" aria-labelledby="contact-title">
      <div className="container contact-content">
        <p className="eyebrow">{data.eyebrow}</p><h2 id="contact-title">{data.title}<br /><span className="accent-text">{data.highlight}</span></h2>
        <p>{data.message}</p><a className="button button-primary" href={`mailto:${data.email}`}>{data.action} <span aria-hidden="true">↗</span></a>
        <ul className="social-links" aria-label="Professional profiles">
          {data.links.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer({ data, socialLinks }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <a className="brand" href="#hero">{data.initials}<span>.</span></a>
        <p>© {new Date().getFullYear()} {data.name}</p>
        <nav className="footer-socials" aria-label="Social media links">
          {socialLinks.map((link) => (
            <a key={link.label} className={`social-link social-link-${link.label.toLowerCase()}`} href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.label} profile`} title={link.label}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                {link.label === 'GitHub' ? (
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .71 2.63.51 3.27.39.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.52.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                ) : link.label === 'LinkedIn' ? (
                  <path d="M5.2 3.4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM1.5 8h3.4v14H1.5V8Zm5.5 0h3.3v1.9h.05A3.63 3.63 0 0 1 13.6 7.8c3.5 0 4.15 2.3 4.15 5.3V22h-3.45v-7.9c0-1.9-.04-4.34-2.65-4.34-2.65 0-3.05 2.07-3.05 4.2V22H7V8Zm12.1 0h3.4v14h-3.4V8Z" />
                ) : (
                  <><circle cx="12" cy="12" r="9.2" /><path d="M2.9 12h18.2M12 2.8c2.4 2.5 3.6 5.55 3.6 9.2s-1.2 6.7-3.6 9.2c-2.4-2.5-3.6-5.55-3.6-9.2s1.2-6.7 3.6-9.2Z" /></>
                )}
              </svg>
            </a>
          ))}
        </nav>
        <a className="button back-top" href="#hero">
          {data.footer.backToTop}
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 14 6-6 6 6" /></svg>
        </a>
      </div>
    </footer>
  );
}
