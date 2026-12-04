import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Raúl Elías | Desarrollador Full Stack',
  description:
    'Portafolio de Raúl Elías: desarrollo Full Stack, diseño UI/UX y proyectos web construidos con React, Next.js, Laravel y .NET.',
  openGraph: {
    title: 'Raúl Elías | Desarrollador Full Stack',
    description:
      'Proyectos Full Stack, aplicaciones web y experiencias digitales con enfoque en UI/UX.',
    type: 'website',
    locale: 'es_SV',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark" data-scroll-behavior="smooth">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <Navbar />
        <main>{children}</main>
        <footer className="site-footer">
          <span>© Raúl Elías · Desarrollador Full Stack</span>
          <div className="footer-links">
            <a href="https://github.com/TonyE24" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/rauldevcode/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:raelias1997@gmail.com">Email</a>
          </div>
        </footer>
      </body>
    </html>
  );
}