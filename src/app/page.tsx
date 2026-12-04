import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Braces,
  Code2,
  Database,
  Layers3,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import ProyectoCard from '@/components/ProyectoCard';
import { portfolioCategories, portfolioProjects } from '@/lib/projects';

const skills = [
  'React',
  'Next.js',
  'TypeScript',
  'PHP · Laravel',
  'C# · .NET',
  'MySQL',
  'Docker',
  'UI/UX',
];

export default function HomePage() {
  return (
    <div className="portfolio-page">
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              RAÚL ELÍAS · DESARROLLADOR FULL STACK
            </p>
            <h1>
              Construyo productos <span>digitales.</span>
              <br />
              Diseño con intención.
            </h1>
            <p className="hero-description">
              Desarrollo experiencias web intuitivas, combinando interfaces cuidadas con backends
              sólidos. Aquí encontrarás proyectos reales que muestran cómo trabajo.
            </p>
            <div className="hero-actions">
              <Link href="#proyectos" className="button button-primary">
                Ver proyectos
                <ArrowRight size={17} />
              </Link>
              <a href="mailto:raelias1997@gmail.com" className="button button-secondary">
                <Mail size={16} />
                Hablemos
              </a>
            </div>
            <div className="hero-meta" aria-label="Resumen del portafolio">
              <div>
                <strong>{portfolioProjects.length.toString().padStart(2, '0')}</strong>
                <span>proyectos seleccionados</span>
              </div>
              <span className="meta-divider" />
              <div>
                <strong>{portfolioCategories.length.toString().padStart(2, '0')}</strong>
                <span>áreas de trabajo</span>
              </div>
              <a
                className="meta-note"
                href="https://github.com/TonyE24"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver GitHub <ArrowRight size={12} />
              </a>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="Ilustración de una interfaz de desarrollo">
            <div className="art-orbit orbit-outer" />
            <div className="art-orbit orbit-inner" />
            <div className="art-spark spark-one"><Sparkles size={17} /></div>
            <div className="art-spark spark-two"><Braces size={18} /></div>
            <div className="code-window">
              <div className="window-topbar">
                <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
                <span>portfolio.ts</span>
                <span className="window-language">TS</span>
              </div>
              <div className="code-content" aria-hidden="true">
                <p><span className="code-line">01</span><span className="code-purple">const</span> raul = {'{'}</p>
                <p><span className="code-line">02</span>&nbsp; <span className="code-blue">rol</span>: <span className="code-green">&quot;Full Stack Developer&quot;</span>,</p>
                <p><span className="code-line">03</span>&nbsp; <span className="code-blue">enfoque</span>: <span className="code-green">&quot;UI/UX + Backend&quot;</span>,</p>
                <p><span className="code-line">04</span>&nbsp; <span className="code-blue">pasión</span>: <span className="code-green">&quot;crear soluciones&quot;</span></p>
                <p><span className="code-line">05</span>{'}'};</p>
                <p className="code-spacer"><span className="code-line">06</span></p>
                <p><span className="code-line">07</span><span className="code-purple">await</span> crearAlgoIncreíble();<span className="cursor-block" /></p>
              </div>
              <div className="window-footer">
                <span><span className="status-dot" /> Desarrollo Full Stack</span>
                <span>main ✳</span>
              </div>
            </div>
            <div className="floating-chip chip-top"><Layers3 size={15} /> UI + Backend</div>
            <div className="floating-chip chip-bottom"><ShieldCheck size={15} /> Código con propósito</div>
          </div>
        </div>
        <a className="scroll-cue" href="#proyectos" aria-label="Desplazarse a proyectos">
          <span />
        </a>
      </section>

      <section className="category-strip" aria-label="Áreas de especialidad">
        <div className="category-strip-inner">
          <span className="category-label">EXPLORA POR ÁREA</span>
          {portfolioCategories.map((categoria) => (
            <Link
              key={categoria.slug}
              href={`/categorias/${categoria.slug}`}
              className="category-pill"
            >
              {categoria.name}
              <ArrowRight size={13} />
            </Link>
          ))}
        </div>
      </section>

      <section className="projects-section content-section" id="proyectos">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="heading-mark">01</span> TRABAJO SELECCIONADO</p>
            <h2>Proyectos con <span>propósito.</span></h2>
          </div>
          <p className="section-intro">
            Una selección de proyectos personales y full-stack. Explora el código y las demos
            disponibles.
          </p>
        </div>

        <div className="project-grid">
          {portfolioProjects.map((proyecto) => (
            <ProyectoCard key={proyecto.slug} proyecto={proyecto} />
          ))}
        </div>
      </section>

      <section className="approach-section content-section" id="sobre-mi">
        <div className="section-heading approach-heading">
          <div>
            <p className="eyebrow"><span className="heading-mark">02</span> SOBRE MÍ</p>
            <h2>Entre el diseño y <span>la ingeniería.</span></h2>
          </div>
          <p className="section-intro">
            Soy desarrollador Full Stack y entusiasta del diseño UI/UX. Me interesa crear software
            que funcione bien y también sea agradable de usar.
          </p>
        </div>

        <div className="approach-grid">
          <article className="approach-card">
            <div className="approach-icon"><Layers3 size={20} /></div>
            <span className="approach-number">01 / EXPERIENCIA</span>
            <h3>Interfaces pensadas para personas</h3>
            <p>Diseño visual claro, navegación intuitiva y atención al detalle en cada pantalla.</p>
            <div className="approach-line" />
          </article>
          <article className="approach-card">
            <div className="approach-icon"><Braces size={20} /></div>
            <span className="approach-number">02 / DESARROLLO</span>
            <h3>De la interfaz a la API</h3>
            <p>Construyo aplicaciones web completas, desde la experiencia frontend hasta los servicios.</p>
            <div className="approach-line" />
          </article>
          <article className="approach-card">
            <div className="approach-icon"><Database size={20} /></div>
            <span className="approach-number">03 / HERRAMIENTAS</span>
            <h3>Tecnología con propósito</h3>
            <p>Elijo las herramientas según las necesidades del proyecto y las personas que lo usan.</p>
            <div className="approach-line" />
          </article>
        </div>

        <div className="skills-block">
          <p className="eyebrow">TECNOLOGÍAS Y HERRAMIENTAS</p>
          <div className="skills-list">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </div>

        <div className="social-links">
          <a href="https://github.com/TonyE24" target="_blank" rel="noopener noreferrer">
            <Code2 size={16} />
            GitHub
            <ArrowRight size={13} />
          </a>
          <a href="https://www.linkedin.com/in/rauldevcode/" target="_blank" rel="noopener noreferrer">
            <BriefcaseBusiness size={16} />
            LinkedIn
            <ArrowRight size={13} />
          </a>
        </div>
      </section>

      <section className="closing-section" id="contacto">
        <div className="closing-glow" aria-hidden="true" />
        <p className="eyebrow"><span className="status-dot" /> HABLEMOS DE TU PRÓXIMO PROYECTO</p>
        <h2>¿Tienes una idea?<br /><span>Hagámosla realidad.</span></h2>
        <a href="mailto:raelias1997@gmail.com" className="button button-primary">
          <Mail size={16} />
          Contactar
          <ArrowDown className="contact-arrow" size={16} />
        </a>
      </section>
    </div>
  );
}
