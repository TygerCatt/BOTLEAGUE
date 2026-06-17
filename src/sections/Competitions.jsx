import './Competitions.css';

/* Placeholder gradient colours for event cards */
const CARD_GRADIENTS = [
  'linear-gradient(135deg, #1a0808 0%, #2d0a0a 40%, #0d0d0d 100%)',
  'linear-gradient(135deg, #080d1a 0%, #0a1a2d 40%, #0a0d10 100%)',
];

const competitions = [
  {
    id: 'c1',
    tag: 'LIVE',
    date: 'Jun 28 – Jul 5, 2026',
    title: 'Bengaluru Regionals',
    desc: 'Kickstart your league journey in India\'s tech capital. Compete across 6 disciplines with over 300 registered teams.',
    location: 'Bengaluru, KA',
    teams: '300+',
    prizePool: '₹8L',
    gradient: CARD_GRADIENTS[0],
    emoji: '🤖',
  },
  {
    id: 'c2',
    tag: 'UPCOMING',
    date: 'Jul 18 – Jul 20, 2026',
    title: 'Grand in Mumbai',
    desc: 'The biggest stage of the season. National-level showdown with elite teams from every state battling for the top podium.',
    location: 'Mumbai, MH',
    teams: '500+',
    prizePool: '₹20L',
    gradient: CARD_GRADIENTS[1],
    emoji: '🏆',
  },
];

const upcomingEvents = [
  { day: '22', month: 'Jun', name: 'Round in Delhi', location: 'Delhi' },
  { day: '05', month: 'Jul', name: 'Bengaluru Regionals', location: 'Bengaluru' },
  { day: '18', month: 'Jul', name: 'Grand in Mumbai', location: 'Mumbai' },
  { day: '30', month: 'Jul', name: 'Chennai Open', location: 'Chennai' },
];

function EventCard({ event }) {
  return (
    <div className="competition-card" id={`event-${event.id}`}>
      {/* Placeholder image */}
      <div
        className="competition-card-img-placeholder"
        style={{ background: event.gradient }}
      >
        <span style={{ fontSize: 72, opacity: 0.15 }}>{event.emoji}</span>
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60%',
          background: 'linear-gradient(to top, rgba(20,20,20,1), transparent)',
        }} />
      </div>

      <div className="competition-card-body">
        <div className="competition-card-meta">
          <span className="competition-card-tag">{event.tag}</span>
          <span className="competition-card-date">{event.date}</span>
        </div>

        <h3 className="competition-card-title">{event.title}</h3>
        <p className="competition-card-desc">{event.desc}</p>

        <div className="competition-card-footer">
          <div className="competition-card-info">
            <div className="competition-info-item">
              <svg className="competition-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              {event.teams} Teams
            </div>
            <div className="competition-info-item">
              <svg className="competition-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              {event.prizePool}
            </div>
          </div>
          <button className="btn btn-primary btn-sm" id={`register-${event.id}`}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Competitions() {
  return (
    <section className="competitions section" id="competitions">
      <div className="container">
        <div className="competitions-header">
          <div>
            <span className="section-label">Events</span>
            <h2 className="section-title">Competitions &amp; Events</h2>
          </div>
          <button className="btn btn-ghost btn-sm" id="view-all-events">
            View All Events
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="competitions-layout">
          {/* Main event cards */}
          <div className="competitions-grid">
            {competitions.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {/* Upcoming sidebar */}
          <div className="competitions-upcoming">
            <p className="upcoming-title">Upcoming</p>
            {upcomingEvents.map((ev, i) => (
              <div className="upcoming-item" key={i} id={`upcoming-${i}`}>
                <div className="upcoming-item-date">
                  <div className="upcoming-date-day">{ev.day}</div>
                  <div className="upcoming-date-month">{ev.month}</div>
                </div>
                <div className="upcoming-item-info">
                  <div className="upcoming-item-name">{ev.name}</div>
                  <div className="upcoming-item-location">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {ev.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
