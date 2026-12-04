import profileImg from '/profile.jpg';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>I build software and teach people how it works.</h1>
          <p>
            Software developer and post-secondary instructor who adapts to what
            clients and learners need, then walks them through every step.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              See projects
            </a>
            <a href="#about" className="btn-outline">
              Contact me
            </a>
          </div>
        </div>
        <img src={profileImg} alt="Jordan Kelloway" className="hero-photo" />
      </div>
    </header>
  );
}
