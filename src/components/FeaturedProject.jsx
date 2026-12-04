import { useState } from 'react';

const codeLines = [
  { text: 'POST /api/thought-records', group: null },
  { text: 'Authorization: Bearer <jwt>', group: null },
  { text: '{', group: null },
  { text: '  "situation": "Presentation at work",', group: 'a' },
  { text: '  "automaticThought": "I will fail",', group: 'a' },
  { text: '  "emotions": ["anxiety", "fear"],', group: 'b' },
  { text: '  "distortions": ["catastrophizing"],', group: 'b' },
  { text: '  "rationalResponse": "I prepared well"', group: null },
  { text: '}', group: null },
];

const notes = [
  {
    id: 'a',
    title: 'Why situation and thought are paired',
    body: 'CBT links automatic thoughts to their triggers. Storing both lets users and therapists trace which situations drive negative thinking.',
  },
  {
    id: 'b',
    title: 'Why emotions and distortions are separate arrays',
    body: 'A single thought can carry multiple emotions and multiple cognitive distortions. Keeping them as lists supports filtering and pattern tracking over time.',
  },
];

export default function FeaturedProject() {
  const [activeNote, setActiveNote] = useState('a');

  function toggle(id) {
    setActiveNote(prev => (prev === id ? '' : id));
  }

  return (
    <section id="projects" className="section">
      <div className="featured">
        <div className="featured-main">
          <h2>CBT Companion API</h2>
          <div className="tech-badges">
            <span className="badge">Java</span>
            <span className="badge">Spring Boot</span>
            <span className="badge">JWT</span>
            <span className="badge">JPA / Hibernate</span>
            <span className="badge">Maven</span>
          </div>
          <p>
            A Spring Boot REST API for a Cognitive Behavioral Therapy companion
            app. Covers thought records, emotion tracking, cognitive distortions
            and therapist-client relationships with role-based access control.
          </p>
          <div className="code-block">
            {codeLines.map((line, i) => (
              <div
                key={i}
                className={`code-line${activeNote && line.group === activeNote ? ' highlight' : ''}`}
              >
                {line.text}
              </div>
            ))}
          </div>
          <div className="featured-links">
            <a href="https://github.com/JKells99/CBT_COMPANION_API" target="_blank" rel="noopener noreferrer">View code</a>
          </div>
        </div>

        <aside className="margin-notes">
          {notes.map(note => (
            <div key={note.id} className="note">
              <button
                className="note-toggle"
                onClick={() => toggle(note.id)}
                aria-expanded={activeNote === note.id}
              >
                {note.title}
              </button>
              {activeNote === note.id && (
                <p className="note-body">{note.body}</p>
              )}
            </div>
          ))}
          <p className="note-reflection">
            <strong>What I'd change now:</strong> Add refresh tokens for
            longer sessions and let therapists leave threaded comments on
            individual thought records.
          </p>
        </aside>
      </div>
    </section>
  );
}
