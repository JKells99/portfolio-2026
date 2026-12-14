import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import CodingCat from './CodingCat';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' nav-scrolled' : ''}`}>
      <a href="#" className="nav-logo" aria-label="Home">
        <CodingCat />
      </a>
      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span className={`hamburger-line${open ? ' open' : ''}`} />
        <span className={`hamburger-line${open ? ' open' : ''}`} />
        <span className={`hamburger-line${open ? ' open' : ''}`} />
      </button>
      <div className={`nav-links${open ? ' nav-open' : ''}`}>
        <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
        <a href="#teaching" onClick={() => setOpen(false)}>Teaching</a>
        <a href="#about" onClick={() => setOpen(false)}>About &amp; Contact</a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
