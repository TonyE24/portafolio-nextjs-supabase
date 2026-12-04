import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, Code2, ExternalLink, FolderGit2 } from 'lucide-react';
import { getProjectBySlug, portfolioProjects } from '@/lib/projects';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export default function ProyectoDetallePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-sm text-slate-400">
          Cargando proyecto...
        </div>
      }
    >
      <ProyectoDetalleContent params={params} />
    </Suspense>
  );
}

async function ProyectoDetalleContent({ params }: PageProps) {
  const { slug } = await params;
  const proyecto = getProjectBySlug(slug);

  if (!proyecto) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/#proyectos"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-lime-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a proyectos
      </Link>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/categorias/${proyecto.categorySlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-lime-400/10 px-3.5 py-1 text-xs font-semibold text-lime-300 transition-colors hover:bg-lime-400/20"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            {proyecto.category}
          </Link>
          {proyecto.featured && (
            <span className="rounded-md bg-amber-400/10 px-2 py-1 text-xs font-medium text-amber-300">
              Proyecto destacado
            </span>
          )}
        </div>

        <h1 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
          {proyecto.title}
        </h1>

        <p className="mb-8 text-lg text-slate-300">{proyecto.summary}</p>

        <div className="mb-8 border-y border-slate-800 py-6">
          <h2 className="mb-3 text-sm font-semibold tracking-wider text-slate-400 uppercase">
            Sobre el proyecto
          </h2>
          <p className="leading-relaxed text-slate-300">{proyecto.description}</p>
        </div>

        <div className="mb-8">
          <h2 className="mb-3 text-sm font-semibold tracking-wider text-slate-400 uppercase">
            Tecnologías
          </h2>
          <div className="flex flex-wrap gap-2">
            {proyecto.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-lime-200"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={proyecto.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-lime-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-lime-300"
          >
            <Code2 className="h-4 w-4" />
            Ver código fuente
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {proyecto.demoUrl && (
            <a
              href={proyecto.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-lime-400/60 hover:text-lime-200"
            >
              Ver demo
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
