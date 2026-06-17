import { useState } from 'react';
import './JoinEcosystem.css';

/* ========================
   JOIN ECOSYSTEM SECTION
   ======================== */
const joinCards = [
  {
    id: 'join-judge',
    icon: '⚖️',
    title: 'Become a Judge',
    desc: 'Share your expertise as a certified technical judge at regional and national competitions.',
    color: '#dc2626',
    fields: [
      { id: 'judge-name', label: 'Full Name', placeholder: 'Your full name', type: 'text' },
      { id: 'judge-email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
      { id: 'judge-expertise', label: 'Area of Expertise', placeholder: 'e.g. Electronics, AI, Mechanical', type: 'text' },
    ],
  },
  {
    id: 'join-volunteer',
    icon: '🙋',
    title: 'Volunteer',
    desc: 'Help run events, support competitors and be part of the BotLeague ground crew.',
    color: '#7c3aed',
    fields: [
      { id: 'vol-name', label: 'Full Name', placeholder: 'Your full name', type: 'text' },
      { id: 'vol-email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
      { id: 'vol-city', label: 'Your City', placeholder: 'e.g. Mumbai, Delhi', type: 'text' },
    ],
  },
  {
    id: 'join-community',
    icon: '🌐',
    title: 'Community Member',
    desc: 'Join the BotLeague network — access forums, workshops, and exclusive member benefits.',
    color: '#059669',
    fields: [
      { id: 'comm-name', label: 'Full Name', placeholder: 'Your full name', type: 'text' },
      { id: 'comm-email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
      { id: 'comm-role', label: 'Role', placeholder: '', type: 'select', options: ['Student', 'Professional', 'Educator', 'Enthusiast'] },
    ],
  },
];

function JoinCard({ card }) {
  const [formData, setFormData] = useState({});

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for signing up as ${card.title}! We'll be in touch.`);
  };

  return (
    <div className="join-card" id={card.id} style={{ '--join-color': card.color }}>
      <div className="join-card-icon">{card.icon}</div>
      <div>
        <div className="join-card-title">{card.title}</div>
        <div className="join-card-desc">{card.desc}</div>
      </div>

      <form className="join-form" onSubmit={handleSubmit}>
        {card.fields.map((field) => (
          <div className="join-input-group" key={field.id}>
            <label className="join-input-label" htmlFor={field.id}>{field.label}</label>
            {field.type === 'select' ? (
              <select
                className="join-select"
                id={field.id}
                value={formData[field.id] || ''}
                onChange={(e) => handleChange(field.id, e.target.value)}
              >
                <option value="" disabled>Select your role</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : (
              <input
                className="join-input"
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.id] || ''}
                onChange={(e) => handleChange(field.id, e.target.value)}
              />
            )}
          </div>
        ))}
        <button type="submit" className="btn btn-primary" id={`${card.id}-submit`}>
          Sign Up
        </button>
      </form>
    </div>
  );
}

export function JoinEcosystem() {
  return (
    <section className="join section" id="join">
      <div className="container">
        <div className="join-header">
          <span className="section-label">Ecosystem</span>
          <h2 className="section-title">Join the Ecosystem</h2>
          <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
            There's a role for everyone — whether you want to compete, judge, volunteer, or simply be part of India's robotics movement.
          </p>
        </div>

        <div className="join-cards">
          {joinCards.map((card) => (
            <JoinCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================
   SPONSORS SECTION
   ======================== */
const platinumSponsors = [
  { name: 'TechCorp', id: 'sp-techcorp' },
  { name: 'RoboWorks', id: 'sp-roboworks' },
  { name: 'MIT Group', id: 'sp-mit' },
];

const goldSponsors = [
  { name: 'Arduino', id: 'sp-arduino' },
  { name: 'SparkFun', id: 'sp-sparkfun' },
  { name: 'Raspberry', id: 'sp-raspberry' },
  { name: 'MathWorks', id: 'sp-mathworks' },
];

const silverSponsors = [
  { name: 'ISRO Tech', id: 'sp-isro' },
  { name: 'IIT Bombay', id: 'sp-iit' },
  { name: 'VIT Squad', id: 'sp-vit' },
  { name: 'StartupIN', id: 'sp-startup' },
  { name: 'PCB Zone', id: 'sp-pcb' },
];

export function Sponsors() {
  return (
    <section className="sponsors" id="sponsors">
      <div className="container">
        <div className="sponsors-header">
          <p className="sponsors-title">Trusted by India's Leading Institutions &amp; Tech Companies</p>
        </div>

        {/* Platinum */}
        <div className="sponsors-tier">
          <p className="sponsors-tier-label">Platinum Partners</p>
          <div className="sponsors-logos">
            {platinumSponsors.map((s) => (
              <div className="sponsor-logo platinum" key={s.id} id={s.id}>
                <span className="sponsor-logo-text">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gold */}
        <div className="sponsors-tier">
          <p className="sponsors-tier-label">Gold Partners</p>
          <div className="sponsors-logos">
            {goldSponsors.map((s) => (
              <div className="sponsor-logo gold" key={s.id} id={s.id}>
                <span className="sponsor-logo-text">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Silver */}
        <div className="sponsors-tier">
          <p className="sponsors-tier-label">Silver Partners</p>
          <div className="sponsors-logos">
            {silverSponsors.map((s) => (
              <div className="sponsor-logo silver" key={s.id} id={s.id}>
                <span className="sponsor-logo-text">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Become a sponsor CTA */}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="btn btn-outline" id="become-sponsor-btn">
            Become a Sponsor →
          </button>
        </div>
      </div>
    </section>
  );
}
