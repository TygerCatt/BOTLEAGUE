import './Journey.css';

const steps = [
  {
    step: '01',
    icon: '🛠️',
    label: 'Step 1',
    title: 'Build Your Bot',
    desc: 'Design and assemble your competitive robot using any platform — Arduino, ROS, custom PCB or more.',
  },
  {
    step: '02',
    icon: '🏙️',
    label: 'Step 2',
    title: 'Compete Across Cities',
    desc: 'Enter regional qualifiers held in 50+ cities across India. Prove your skills at the local level.',
  },
  {
    step: '03',
    icon: '🌏',
    label: 'Step 3',
    title: 'Enter National Arenas',
    desc: 'Top qualifiers advance to national-level competitions with elite competitors from every state.',
  },
  {
    step: '04',
    icon: '🏆',
    label: 'Step 4',
    title: 'Join the League',
    desc: 'Champions enter the BotLeague professional tier — complete with rankings, sponsorships & media coverage.',
  },
];

export default function Journey() {
  return (
    <section className="journey section" id="journey">
      <div className="container">
        <div className="journey-header">
          <span className="section-label">Your Journey</span>
          <h2 className="section-title">Your Path to the League</h2>
          <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
            Every champion started somewhere. Follow the proven roadmap from your garage to the national stage.
          </p>
        </div>

        <div className="timeline">
          {steps.map((step, idx) => (
            <div className="timeline-item" key={step.step} id={`journey-step-${idx + 1}`}>
              <div className="timeline-icon-wrap">
                <span className="timeline-icon">{step.icon}</span>
                <span className="timeline-step">{step.step}</span>
              </div>
              <div className="timeline-content">
                <p className="timeline-step-label">{step.label}</p>
                <h3 className="timeline-title">{step.title}</h3>
                <p className="timeline-desc">{step.desc}</p>
              </div>
              {idx < steps.length - 1 && <div className="timeline-connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
