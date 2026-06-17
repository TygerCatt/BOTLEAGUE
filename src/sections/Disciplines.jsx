import './Disciplines.css';

/* Gradient placeholders – each discipline gets a unique dark color */
const disciplines = [
  {
    id: 'disc-robo-race',
    name: 'Robo Race',
    tag: 'Speed',
    desc: 'Autonomous and RC racing on precision tracks. Pure speed engineering.',
    emoji: '🏎️',
    gradient: 'linear-gradient(135deg, #1a0d00 0%, #2d1600 50%, #0d0a05 100%)',
  },
  {
    id: 'disc-line-follower',
    name: 'Line Follower',
    tag: 'Precision',
    desc: 'Sensor-based autonomous navigation along complex paths.',
    emoji: '➰',
    gradient: 'linear-gradient(135deg, #001a0d 0%, #002d1a 50%, #00100a 100%)',
  },
  {
    id: 'disc-rc-racing',
    name: 'RC Racing',
    tag: 'Control',
    desc: 'Manually controlled high-speed chassis racing circuit.',
    emoji: '🎮',
    gradient: 'linear-gradient(135deg, #00061a 0%, #00102d 50%, #000810 100%)',
  },
  {
    id: 'disc-robo-hockey',
    name: 'Robo Hockey',
    tag: 'Team Sport',
    desc: 'Two-bot team sport — maneuver a puck into the opposing goal.',
    emoji: '🏒',
    gradient: 'linear-gradient(135deg, #1a001a 0%, #2d002d 50%, #0d000d 100%)',
  },
  {
    id: 'disc-robo-war',
    name: 'Robo War',
    tag: 'Combat',
    desc: 'Ultimate robot combat — destroy, disable, or push opponents out of the arena.',
    emoji: '⚔️',
    gradient: 'linear-gradient(135deg, #1a0000 0%, #3d0000 50%, #140000 100%)',
  },
  {
    id: 'disc-maze-solve',
    name: 'Maze Solver',
    tag: 'AI',
    desc: 'Autonomous robots navigate randomised mazes in the fastest time.',
    emoji: '🧩',
    gradient: 'linear-gradient(135deg, #0a001a 0%, #18003d 50%, #07000f 100%)',
  },
];

export default function Disciplines() {
  return (
    <section className="disciplines section" id="disciplines">
      <div className="container">
        <div className="disciplines-header">
          <span className="section-label">Compete</span>
          <h2 className="section-title">
            Competition<br />
            <span style={{ color: 'var(--color-red-bright)' }}>Disciplines</span>
          </h2>
        </div>

        <div className="disciplines-grid">
          {disciplines.map((disc) => (
            <div className="discipline-card" key={disc.id} id={disc.id}>
              {/* Background */}
              <div
                className="discipline-bg"
                style={{ background: disc.gradient }}
              >
                <div className="discipline-placeholder">
                  <span className="discipline-emoji">{disc.emoji}</span>
                </div>
              </div>

              {/* Overlay */}
              <div className="discipline-overlay" />

              {/* Arrow */}
              <div className="discipline-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>

              {/* Content */}
              <div className="discipline-content">
                <span className="discipline-tag">{disc.tag}</span>
                <h3 className="discipline-name">{disc.name}</h3>
                <p className="discipline-desc">{disc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
