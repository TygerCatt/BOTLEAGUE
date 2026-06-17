import './Categories.css';

const categories = [
  {
    icon: '🤖',
    name: 'Mini Brawlers',
    desc: 'Lightweight combat bots under 500g battling in a compact arena.',
    tag: 'Combat',
    color: '#dc2626',
    id: 'cat-mini',
    number: '01',
  },
  {
    icon: '🔬',
    name: 'Junior Innovators',
    desc: 'School-level category fostering early robotics talent and creativity.',
    tag: 'Education',
    color: '#2563eb',
    id: 'cat-junior',
    number: '02',
  },
  {
    icon: '⚡',
    name: 'Young Engineers',
    desc: 'College-level open engineering challenge with custom robot design.',
    tag: 'Engineering',
    color: '#7c3aed',
    id: 'cat-young',
    number: '03',
  },
  {
    icon: '🧠',
    name: 'Robo Minds',
    desc: 'Autonomous intelligence category — AI, pathfinding, and smart systems.',
    tag: 'AI / Autonomous',
    color: '#059669',
    id: 'cat-robo',
    number: '04',
  },
];

export default function Categories() {
  return (
    <section className="categories section" id="categories">
      <div className="container">
        <div className="categories-header">
          <span className="section-label">Compete</span>
          <h2 className="section-title">Categories</h2>
          <p className="section-subtitle" style={{ margin: '12px auto 0' }}>
            From school-level sparks to professional-grade battles — find your arena.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              className="category-card"
              key={cat.id}
              id={cat.id}
              style={{ '--category-color': cat.color }}
            >
              <div className="category-card-icon">
                {cat.icon}
                <span className="category-card-number">{cat.number}</span>
              </div>
              <div className="category-card-name">{cat.name}</div>
              <div className="category-card-desc">{cat.desc}</div>
              <span className="category-card-tag">{cat.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
