import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{portfolioData.about.eyebrow}</span>
          <h2 className="section-title">{portfolioData.about.title}</h2>
        </div>

        <div className="about-grid">
          <div className="about-card">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="skills-grid">
            {portfolioData.skillGroups.map((group) => (
              <div key={group.category} className="skill-group-card">
                <h3 className="skill-group-title">{group.category}</h3>
                <ul className="tag-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}