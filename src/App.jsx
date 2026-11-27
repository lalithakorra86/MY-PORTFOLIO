import { useEffect, useState } from 'react';
import portfolioData from './data/portfolioData.js';
import { About, Contact, Education, Footer, Hero, Navbar, Projects, Skills } from './components/Portfolio.jsx';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('korra-portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeSection, setActiveSection] = useState('');

  // Apply and remember the selected color theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('korra-portfolio-theme', theme);
    } catch {
      // The theme still applies for the current visit when storage is unavailable.
    }
  }, [theme]);

  // Reveal sections as they enter the viewport.
  useEffect(() => {
    document.documentElement.classList.add('js-enabled');
    const sections = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keep the matching navigation link current while scrolling.
  useEffect(() => {
    let animationFrame = 0;
    function updateActiveSection() {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const header = document.querySelector('.site-header');
        const readingLine = header.getBoundingClientRect().bottom + 24;
        let current = '';
        portfolioData.navigation.forEach(({ id }) => {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= readingLine) current = id;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = portfolioData.navigation[portfolioData.navigation.length - 1].id;
        }
        setActiveSection(current);
      });
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <Navbar
        data={portfolioData}
        theme={theme}
        activeSection={activeSection}
        onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
      />
      <main>
        <Hero data={portfolioData.hero} />
        <About data={portfolioData.about} />
        <Skills data={portfolioData.skills} />
        <Projects data={portfolioData.projects} />
        <Education data={portfolioData.education} />
        <Contact data={portfolioData.contact} />
      </main>
      <Footer data={portfolioData} socialLinks={portfolioData.contact.links} />
    </>
  );
}
