import Link from 'next/link';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2 } from 'lucide-react';
import type { PortfolioProject } from '@/lib/projects';

export default function ProyectoCard({ proyecto }: { proyecto: PortfolioProject }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <Link href={`/categorias/${proyecto.categorySlug}`} className="project-category">
          <FolderGit2 size={13} />
          {proyecto.category}
        </Link>
        {proyecto.featured && <span className="project-featured">Destacado</span>}
      </div>

      <div className="project-card-body">
        <Link href={`/proyectos/${proyecto.slug}`} className="project-card-title">
          {proyecto.title}
        </Link>
        <p className="project-card-summary">{proyecto.summary}</p>

        <div className="project-technologies">
          {proyecto.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-card-links">
          <Link href={`/proyectos/${proyecto.slug}`} className="project-details-link">
            Ver proyecto
            <ArrowUpRight size={15} />
          </Link>
          <a
            href={proyecto.repositoryUrl}
            className="project-source-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver código fuente de ${proyecto.title} en GitHub`}
          >
            <Code2 size={14} />
            Código
          </a>
          {proyecto.demoUrl && (
            <a
              href={proyecto.demoUrl}
              className="project-source-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${proyecto.title}`}
            >
              Demo
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
