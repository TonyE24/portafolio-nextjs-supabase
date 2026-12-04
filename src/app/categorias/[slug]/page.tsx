import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, Layers } from 'lucide-react';
import ProyectoCard from '@/components/ProyectoCard';
import { getProjectsByCategory, portfolioCategories } from '@/lib/projects';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return portfolioCategories.map((category) => ({ slug: category.slug }));
}

export default function CategoriaPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-20 text-sm text-slate-400">
          Cargando proyectos...
        </div>
      }
    >
      <CategoriaContent params={params} />
    </Suspense>
  );
}

async function CategoriaContent({ params }: PageProps) {
  const { slug } = await params;
  const categoria = portfolioCategories.find((item) => item.slug === slug);
  const proyectos = getProjectsByCategory(slug);

  if (!categoria || proyectos.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Link
        href="/#proyectos"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-lime-300"
      >
        <ArrowLeft className="h-4 w-4" />
        Todos los proyectos
      </Link>

      <div className="mb-10 flex items-center gap-3 border-b border-slate-800 pb-6">
        <div className="rounded-xl bg-lime-400/10 p-3 text-lime-300">
          <Layers className="h-7 w-7" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider text-lime-300 uppercase">
            Proyectos por área · {proyectos.length}
          </p>
          <h1 className="text-3xl font-bold text-white">{categoria.name}</h1>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((proyecto) => (
          <ProyectoCard key={proyecto.slug} proyecto={proyecto} />
        ))}
      </div>
    </div>
  );
}
