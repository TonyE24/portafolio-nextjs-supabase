import Link from 'next/link';
import { ArrowUpRight, Braces, Code2 } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-nav">
        <Link href="/" className="brand-link" aria-label="Raúl Elías, inicio">
          <span className="brand-mark"><Braces size={18} /></span>
          <span>Raúl <span className="brand-divider">/</span> Elías<span className="brand-suffix">.</span></span>
        </Link>
        <nav className="nav-links" aria-label="Navegación principal">
          <Link href="/#proyectos">Proyectos</Link>
          <Link href="/#sobre-mi">Sobre mí</Link>
          <a href="https://github.com/TonyE24" target="_blank" rel="noopener noreferrer" className="nav-github">
            <Code2 size={14} />
            GitHub
          </a>
          <a href="mailto:raelias1997@gmail.com" className="nav-contact">
            Contacto
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
