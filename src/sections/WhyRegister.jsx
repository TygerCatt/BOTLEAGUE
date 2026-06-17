import './WhyRegister.css';

const reasons = [
  {
    icon: '🏅',
    title: 'National Recognition',
    desc: 'Your performance is tracked on a national leaderboard — visible to colleges, recruiters and sponsors.',
  },
  {
    icon: '⚖️',
    title: 'Fair Judging',
    desc: 'Transparent, technology-backed judging systems with standardised scoring across all venues.',
  },
  {
    icon: '📈',
    title: 'Career OPS',
    desc: 'Top performers receive mentorship, internship referrals and direct industry connections.',
  },
  {
    icon: '⚡',
    title: 'High-Energy ECO',
    desc: 'Join a vibrant community of builders, makers, and innovators who share your passion.',
  },
];

const leaderboardData = [
  { rank: 1, rankClass: 'gold', avatar: 'AR', name: 'Aryan Rao', team: 'Team Infinity', score: '4820', bar: 100, bg: '#2a1a00' },
  { rank: 2, rankClass: 'silver', avatar: 'PK', name: 'Priya Krishnan', team: 'Robo Phoenix', score: '4650', bar: 96, bg: '#1a1a2a' },
  { rank: 3, rankClass: 'bronze', avatar: 'MS', name: 'Mihir Shah', team: 'Voltage Labs', score: '#4410', bar: 91, bg: '#1a0a0a' },
  { rank: 4, rankClass: 'normal', avatar: 'DV', name: 'Divya Vemuri', team: 'NeuralBots', score: '4280', bar: 89, bg: '#0d1a0d' },
  { rank: 5, rankClass: 'normal', avatar: 'RN', name: 'Rahul Nair', team: 'Circuit Kings', score: '4100', bar: 85, bg: '#1a0d1a' },
];

const rankLabels = ['', '🥇', '🥈', '🥉'];

export default function WhyRegister() {
  return (
    <section className="why-register section" id="why-register">
      <div className="container">
        <div className="why-register-layout">
          {/* Left */}
          <div className="why-register-left">
            <div>
              <span className="section-label">Advantage</span>
              <h2 className="section-title">
                Why Register?<br />
                <span style={{ color: 'var(--color-red-bright)' }}>The League Advantage</span>
              </h2>
              <p className="section-subtitle" style={{ marginTop: 12 }}>
                More than a competition — a career launchpad, community, and credential all in one.
              </p>
            </div>

            <div className="why-list">
              {reasons.map((r, i) => (
                <div className="why-item" key={i} id={`why-item-${i}`}>
                  <div className="why-item-icon">{r.icon}</div>
                  <div>
                    <div className="why-item-title">{r.title}</div>
                    <div className="why-item-desc">{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary" style={{ width: 'fit-content' }} id="why-register-btn">
              Register Now — Free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Right – Leaderboard */}
          <div className="why-register-right">
            <div className="leaderboard-card">
              <div className="leaderboard-header">
                <span className="leaderboard-title">NATIONAL LEADERBOARD</span>
                <div className="leaderboard-live">
                  <span className="leaderboard-live-dot" />
                  LIVE
                </div>
              </div>

              <div className="leaderboard-body">
                {leaderboardData.map((row) => (
                  <div className="leaderboard-row" key={row.rank} id={`lb-row-${row.rank}`}>
                    <span className={`leaderboard-rank ${row.rankClass}`}>
                      {row.rank <= 3 ? rankLabels[row.rank] : `#${row.rank}`}
                    </span>
                    <div
                      className="leaderboard-avatar"
                      style={{ background: row.bg, color: 'var(--color-white-80)' }}
                    >
                      {row.avatar}
                    </div>
                    <div className="leaderboard-info">
                      <div className="leaderboard-name">{row.name}</div>
                      <div className="leaderboard-team">{row.team}</div>
                    </div>
                    <div>
                      <div className="leaderboard-score">{row.score}</div>
                      <div className="leaderboard-bar-wrap">
                        <div
                          className="leaderboard-bar"
                          style={{ width: `${row.bar}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA beneath leaderboard */}
            <div
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-red)',
                borderRadius: 'var(--radius-lg)',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'var(--color-white)',
                  marginBottom: 4,
                }}>Your name could be here</div>
                <div style={{ fontSize: 12, color: 'var(--color-white-40)' }}>
                  Registrations open until Aug 2026
                </div>
              </div>
              <button className="btn btn-primary btn-sm" id="leaderboard-cta">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
