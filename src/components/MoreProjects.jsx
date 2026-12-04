export default function MoreProjects() {
  return (
    <section className="section">
      <h2 className="section-title">More projects</h2>
      <div className="project-grid">
        <div className="project-card">
          <h3>Sleep Logger API</h3>
          <div className="tech-badges">
            <span className="badge">Node.js</span>
            <span className="badge">Express</span>
            <span className="badge">JavaScript</span>
          </div>
          <p>
            A Node.js API for logging and tracking sleep data, helping users
            build better rest habits. Captures night and morning
            entries to map mood, anxiety and sleep quality.
          </p>
          <a href="https://github.com/JKells99/sleeploggerapi" target="_blank" rel="noopener noreferrer">View code</a>
        </div>
        <div className="project-card">
          <h3>Chat App API</h3>
          <div className="tech-badges">
            <span className="badge">Node.js</span>
            <span className="badge">Express</span>
            <span className="badge">WebSockets</span>
          </div>
          <p>
            A real-time chat backend built with Node.js, Express and WebSockets.
            Includes a data access layer, user routes and authenticated
            WebSocket connections.
          </p>
          <a href="https://github.com/JKells99/ChatAppAPIWebSockets" target="_blank" rel="noopener noreferrer">View code</a>
        </div>
      </div>
    </section>
  );
}
