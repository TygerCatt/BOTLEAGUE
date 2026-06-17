import './Hero.css';

export default function Hero() {
  const handleScroll = () => {
    document.getElementById('competitions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-bg-image" />
        <div className="hero-grid" />
        <div className="hero-scanline" />
        <div className="hero-vignette" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-inner">
          {/* Left Column */}
          <div className="hero-left animate-fade-in-up">
            {/* Live Badge */}
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Season 2026 — Now Open
            </div>

            {/* Title */}
            <h1 className="hero-title">
              <span className="hero-title-line">India's</span>
              <span className="hero-title-line">Ultimate</span>
              <span className="hero-title-line red">Robotics</span>
              <span className="hero-title-line">Arena</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Build. Compete. Back The Nation. The fastest growing competitive robotics league,
              where engineers become champions. Join thousands of builders across India.
            </p>

            {/* Stats */}
            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">50<span>+</span></div>
                <div className="hero-stat-label">Cities</div>
              </div>
              <div>
                <div className="hero-stat-value">10<span>K+</span></div>
                <div className="hero-stat-label">Participants</div>
              </div>
              <div>
                <div className="hero-stat-value">₹50<span>L</span></div>
                <div className="hero-stat-label">Prize Pool</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="hero-actions">
              <button className="btn btn-primary" id="hero-register-btn">
                Register Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="btn btn-outline" id="hero-explore-btn">
                Explore Events
              </button>
            </div>
          </div>

          {/* Right Column – Arena Visual */}
          <div className="hero-right">
            <div className="hero-arena animate-float">
              {/* Concentric rings */}
              <div className="hero-arena-ring" />
              <div className="hero-arena-ring" />
              <div className="hero-arena-ring" />

              {/* Robot placeholder SVG */}
              <div className="hero-robot-placeholder">
                <svg
                  className="hero-robot-svg"
                  viewBox="0 0 300 300"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Robot arena illustration"
                >
                  {/* Glow circle */}
                  <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(220,38,38,0.15)" strokeWidth="2" strokeDasharray="8 4" />
                  <circle cx="150" cy="150" r="100" fill="none" stroke="rgba(220,38,38,0.1)" strokeWidth="1" />

                  {/* Body */}
                  <rect x="95" y="100" width="110" height="100" rx="10" fill="#1a1a1a" stroke="#dc2626" strokeWidth="2" />

                  {/* Head */}
                  <rect x="110" y="65" width="80" height="55" rx="8" fill="#1c1c1c" stroke="#dc2626" strokeWidth="2" />

                  {/* Eyes */}
                  <rect x="122" y="80" width="22" height="14" rx="4" fill="#dc2626" opacity="0.9">
                    <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
                  </rect>
                  <rect x="156" y="80" width="22" height="14" rx="4" fill="#dc2626" opacity="0.9">
                    <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" begin="0.3s" repeatCount="indefinite" />
                  </rect>

                  {/* Antenna */}
                  <line x1="150" y1="65" x2="150" y2="40" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="150" cy="36" r="6" fill="#ef4444">
                    <animate attributeName="r" values="6;8;6" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
                  </circle>

                  {/* Chest panel */}
                  <rect x="115" y="118" width="70" height="40" rx="4" fill="#0d0d0d" stroke="rgba(220,38,38,0.4)" strokeWidth="1" />
                  <rect x="120" y="124" width="18" height="8" rx="2" fill="#dc2626" opacity="0.7" />
                  <rect x="143" y="124" width="18" height="8" rx="2" fill="rgba(220,38,38,0.3)" />
                  <rect x="166" y="124" width="14" height="8" rx="2" fill="rgba(220,38,38,0.2)" />
                  <line x1="120" y1="137" x2="180" y2="137" stroke="rgba(220,38,38,0.3)" strokeWidth="1" />
                  <rect x="120" y="141" width="35" height="6" rx="2" fill="rgba(220,38,38,0.2)" />

                  {/* Arms */}
                  <rect x="55" y="105" width="40" height="22" rx="8" fill="#1a1a1a" stroke="#dc2626" strokeWidth="1.5" />
                  <rect x="205" y="105" width="40" height="22" rx="8" fill="#1a1a1a" stroke="#dc2626" strokeWidth="1.5" />

                  {/* Hands */}
                  <rect x="42" y="116" width="16" height="30" rx="5" fill="#1c1c1c" stroke="rgba(220,38,38,0.6)" strokeWidth="1" />
                  <rect x="242" y="116" width="16" height="30" rx="5" fill="#1c1c1c" stroke="rgba(220,38,38,0.6)" strokeWidth="1" />

                  {/* Legs */}
                  <rect x="110" y="195" width="30" height="50" rx="6" fill="#1a1a1a" stroke="#dc2626" strokeWidth="1.5" />
                  <rect x="160" y="195" width="30" height="50" rx="6" fill="#1a1a1a" stroke="#dc2626" strokeWidth="1.5" />

                  {/* Feet */}
                  <rect x="100" y="238" width="50" height="16" rx="6" fill="#111" stroke="rgba(220,38,38,0.5)" strokeWidth="1" />
                  <rect x="150" y="238" width="50" height="16" rx="6" fill="#111" stroke="rgba(220,38,38,0.5)" strokeWidth="1" />

                  {/* Energy lines */}
                  <line x1="60" y1="145" x2="95" y2="150" stroke="rgba(220,38,38,0.4)" strokeWidth="2" strokeDasharray="4 2">
                    <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.8s" repeatCount="indefinite" />
                  </line>
                  <line x1="205" y1="150" x2="240" y2="145" stroke="rgba(220,38,38,0.4)" strokeWidth="2" strokeDasharray="4 2">
                    <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.8s" begin="0.5s" repeatCount="indefinite" />
                  </line>
                </svg>
              </div>

              {/* Decorative dots */}
              <div className="hero-dots">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className="hero-dot" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="hero-scroll" onClick={handleScroll} aria-label="Scroll down" id="hero-scroll-btn">
        <span className="hero-scroll-text">Scroll</span>
        <span className="hero-scroll-line" />
      </button>
    </section>
  );
}
