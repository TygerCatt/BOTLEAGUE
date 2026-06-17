import './About.css';

const features = [
  {
    icon: '📋',
    title: 'Structured Events',
    desc: 'Nationally standardised rulebooks across all disciplines ensure fair, consistent competition.',
  },
  {
    icon: '🪪',
    title: 'Digital Identity',
    desc: 'Verified profiles, rankings and achievement badges — your robotics passport.',
  },
  {
    icon: '📊',
    title: 'National Ranking',
    desc: 'Live ELO-style leaderboards tracking individual and team performance season-wide.',
  },
  {
    icon: '📈',
    title: 'Career Pathway',
    desc: 'Top performers connect with industry partners, R&D labs and government initiatives.',
  },
];

const stats = [
  { value: '50', unit: '+', label: 'Cities' },
  { value: '200', unit: '+', label: 'Events/yr' },
  { value: '10K', unit: '+', label: 'Members' },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-layout">
          {/* Left: Text content */}
          <div className="about-left">
            <div>
              <span className="section-label">What Is BotLeague?</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                India's Premier<br />
                <span style={{ color: 'var(--color-red-bright)' }}>Robotics League</span>
              </h2>
              <p className="section-subtitle">
                BotLeague is a structured, nationwide competitive robotics ecosystem. 
                We unite builders, engineers, and innovators through thrilling competitions 
                with real stakes, real rankings, and real opportunities.
              </p>
            </div>

            {/* Feature grid */}
            <div className="about-features">
              {features.map((feat, i) => (
                <div className="about-feature" key={i} id={`about-feat-${i}`}>
                  <div className="about-feature-icon">{feat.icon}</div>
                  <div>
                    <div className="about-feature-title">{feat.title}</div>
                    <div className="about-feature-desc">{feat.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary" style={{ width: 'fit-content' }} id="about-learn-more">
              Learn More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Right: Visual card */}
          <div className="about-right">
            <div className="about-visual">
              {/* Floating badge 1 */}
              <div className="about-float-badge top-right">
                <span className="about-float-badge-icon">🚀</span>
                <div>
                  <div className="about-float-badge-text">Season 2026</div>
                  <div className="about-float-badge-sub">Now Registering</div>
                </div>
              </div>

              {/* Main card */}
              <div className="about-main-card">
                {/* Placeholder arena image */}
                <div className="about-card-image-placeholder">
                  <svg width="220" height="220" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.25 }}>
                    <circle cx="110" cy="110" r="100" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="10 5" />
                    <circle cx="110" cy="110" r="70" fill="none" stroke="#dc2626" strokeWidth="1" />
                    <circle cx="110" cy="110" r="40" fill="rgba(220,38,38,0.1)" stroke="#dc2626" strokeWidth="1" />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#dc2626" fontSize="40" fontFamily="sans-serif">⚔️</text>
                    <text x="50%" y="65%" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="sans-serif">ARENA LIVE</text>
                  </svg>
                </div>

                {/* Stats */}
                <div className="about-card-content">
                  <div className="about-card-stats">
                    {stats.map((stat, i) => (
                      <div className="about-card-stat" key={i}>
                        <div className="about-card-stat-value">
                          {stat.value}<span>{stat.unit}</span>
                        </div>
                        <div className="about-card-stat-label">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="about-float-badge bottom-left">
                <span className="about-float-badge-icon">🏅</span>
                <div>
                  <div className="about-float-badge-text">₹50L+ Prizes</div>
                  <div className="about-float-badge-sub">This Season</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
