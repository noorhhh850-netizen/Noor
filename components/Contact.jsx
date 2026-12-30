import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = portfolioData.contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <div>
            <span className="section-eyebrow">{portfolioData.contact.eyebrow}</span>
            <h2 className="section-title">{portfolioData.contact.title}</h2>
            <p className="section-subtitle">{portfolioData.contact.description}</p>
          </div>

          <div className="contact-email-row">
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="btn btn-primary"
            >
              <Mail size={18} aria-hidden="true" />
              {portfolioData.contact.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`btn btn-secondary ${copied ? 'btn-copied' : ''}`}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={17} aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={17} aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </div>

          <div className="contact-socials">
            <a
              href={portfolioData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub profile (opens in new tab)"
            >
              <GitHubIcon />
              GitHub
            </a>

            <a
              href={portfolioData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn profile (opens in new tab)"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}