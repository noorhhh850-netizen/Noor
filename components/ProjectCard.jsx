import { Code2, ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h3 className="project-title">{project.title}</h3>
        <span className="project-year">{project.year}</span>
      </div>

      <p className="project-description">{project.description}</p>

      <ul className="tag-list project-tech" aria-label={`Technologies used in ${project.title}`}>
        {project.tech.map((item) => (
          <li key={item} className="tag">
            {item}
          </li>
        ))}
      </ul>

      <div className="project-links">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`Live demo of ${project.title} (opens in new tab)`}
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link project-link-muted"
            aria-label={`Source code for ${project.title} (opens in new tab)`}
          >
            <Code2 size={16} aria-hidden="true" />
            Source Code
          </a>
        )}
      </div>
    </article>
  );
}