import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground">Bagas<span className="text-primary">.</span></h3>
            <p className="text-muted-foreground mt-2 max-w-sm">
              Frontend Developer creating modern, responsive, and professional web experiences.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FiGithub size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FiLinkedin size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <FiInstagram size={24} />
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="p-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity cursor-pointer mb-4"
              aria-label="Back to top"
            >
              <FiArrowUp size={20} />
            </Link>
            <p className="text-muted-foreground text-sm">
              &copy; {currentYear} Bagas. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
