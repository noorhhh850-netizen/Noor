import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {currentYear} {portfolioData.name}. All rights reserved.
        </p>
        <a href="#top" className="footer-back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}