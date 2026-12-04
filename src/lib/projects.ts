export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  summary: string;
  description: string;
  technologies: string[];
  repositoryUrl: string;
  demoUrl?: string;
  featured: boolean;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'mark-intelligence',
    title: 'MarkIntelligence',
    category: 'Full Stack',
    categorySlug: 'full-stack',
    summary:
      'Plataforma de inteligencia de mercado para pymes, con analítica interactiva y una API REST desacoplada.',
    description:
      'Proyecto desarrollado para el Reto Ogilvy El Salvador. Reúne módulos de análisis de mercado, tendencias, proyección de ventas e identificación de oportunidades en una sola plataforma.',
    technologies: ['React', 'TypeScript', 'Laravel 11', 'MySQL'],
    repositoryUrl: 'https://github.com/TonyE24/MarkIntelligence',
    demoUrl: 'https://mark-intelligence.vercel.app/login',
    featured: true,
  },
  {
    slug: 'clima-claro',
    title: 'Clima Claro',
    category: 'Aplicación web',
    categorySlug: 'aplicaciones-web',
    summary:
      'Aplicación responsive para consultar el clima, buscar ciudades y guardar lugares favoritos.',
    description:
      'Aplicación construida con Next.js que consulta Open-Meteo mediante un Route Handler. Incluye estados de carga y error, además de favoritos guardados en el navegador.',
    technologies: ['Next.js 16', 'React', 'TypeScript', 'Open-Meteo'],
    repositoryUrl: 'https://github.com/TonyE24/clima-app',
    demoUrl: 'https://clima-app-jet.vercel.app/',
    featured: true,
  },
  {
    slug: 'eurosoccer',
    title: 'EuroSoccer',
    category: '.NET & móvil',
    categorySlug: 'dotnet-movil',
    summary:
      'Sistema de reserva de canchas con proyectos separados para API, aplicación móvil y experiencia web.',
    description:
      'Solución organizada en una API ASP.NET Core, una aplicación móvil .NET MAUI y un proyecto web. Los proyectos de servidor apuntan a .NET 10.',
    technologies: ['C#', '.NET 10', 'ASP.NET Core', '.NET MAUI'],
    repositoryUrl: 'https://github.com/TonyE24/EuroSoccer',
    featured: true,
  },
  {
    slug: 'ecommerce-api-secure',
    title: 'API para tienda online',
    category: 'Backend & APIs',
    categorySlug: 'backend-apis',
    summary:
      'API REST para productos, órdenes y pagos, con autenticación JWT y documentación Swagger.',
    description:
      'Backend desarrollado con Laravel 12. Incluye autenticación con JWT, gestión de productos y órdenes, pagos de prueba con Stripe y documentación de endpoints con Swagger.',
    technologies: ['Laravel 12', 'PHP', 'JWT', 'Stripe', 'Swagger'],
    repositoryUrl: 'https://github.com/TonyE24/ecommerce-api-secure',
    featured: true,
  },
  {
    slug: 'home-horizon',
    title: 'HomeHorizon',
    category: 'Frontend & UI/UX',
    categorySlug: 'frontend-ui-ux',
    summary:
      'Experiencia inmobiliaria enfocada en explorar propiedades con una navegación intuitiva y filtros.',
    description:
      'Proyecto web centrado en la experiencia de usuario, la presentación visual de propiedades y una navegación clara para facilitar su exploración.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    repositoryUrl: 'https://github.com/TonyE24/HomeHorizon',
    featured: false,
  },
  {
    slug: 'descubre-el-salvador',
    title: 'Descubre El Salvador',
    category: 'Frontend',
    categorySlug: 'frontend-ui-ux',
    summary:
      'Plataforma turística para descubrir destinos, gastronomía y tradiciones de El Salvador.',
    description:
      'Sitio web responsive que reúne una galería de destinos turísticos con información cultural, gastronomía y tradiciones salvadoreñas.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repositoryUrl: 'https://github.com/TonyE24/DescubreElSalvador',
    featured: false,
  },
];

export const portfolioCategories = Array.from(
  new Map(
    portfolioProjects.map((project) => [
      project.categorySlug,
      { slug: project.categorySlug, name: project.category },
    ])
  ).values()
);

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(categorySlug: string) {
  return portfolioProjects.filter((project) => project.categorySlug === categorySlug);
}
