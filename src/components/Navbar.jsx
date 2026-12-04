import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="nav">
      <strong>Jordan</strong>
      <div className="nav-links">
        <a href="#projects">Projects</a>
        <a href="#teaching">Teaching</a>
        <a href="#about">About &amp; Contact</a>
        <ThemeToggle />
      </div>
    </nav>
  );
}
