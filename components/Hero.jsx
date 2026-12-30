import { ArrowDownRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-top-row">
          <div
            className="avatar-badge"
            role="img"
            aria-label={`${portfolioData.name} initials`}
          >
            {portfolioData.initials}
          </div>

          <span className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {portfolioData.availabilityBadge}
          </span>
        </div>

        <h1 className="hero-name">{portfolioData.name}</h1>
        <p className="hero-role">{portfolioData.role}</p>
        <p className="hero-bio">{portfolioData.bio}</p>

        <div className="hero-cta-group">
          <a href="#projects" className="btn btn-primary">
            View Projects
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-secondary">
            <Mail size={17} aria-hidden="true" />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}