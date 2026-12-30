import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected Work</h2>
          <p className="section-subtitle">
            A few projects that reflect my focus on clean interfaces, performance, and maintainable frontend architecture.
          </p>
        </div>

        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}