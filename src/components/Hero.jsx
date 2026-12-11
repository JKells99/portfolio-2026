import profileImg from '/profile.jpg';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>I build software solutions, and I teach people how to do it too.</h1>
          <p>
            I'm a software developer and post-secondary professional who adapts to what
            clients and learners need. Then I guide them to success with a focus on quality, efficiency, and collaboration.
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
