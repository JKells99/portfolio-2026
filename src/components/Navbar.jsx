import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <strong>Jordan</strong>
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
