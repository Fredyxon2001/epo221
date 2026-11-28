import { publicArticle,articleMetadata } from '@/lib/public-metadata';
import { notFound } from 'next/navigation';
import { ArticuloMarkdown } from '@/components/publico/ArticuloMarkdown';
import { JsonLd } from '@/components/publico/JsonLd';

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;return articleMetadata(await publicArticle('noticias',slug),'/publico/noticias/'+encodeURIComponent(slug));}

export default async function NoticiaDetalle(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const n=await publicArticle('noticias',params.slug);
  if (!n) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 pt-32 pb-20">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: n.titulo,
        ...(n.resumen ? { description: n.resumen } : {}),
        ...(n.imagen_url ? { image: [n.imagen_url] } : { image: ['https://epo221.edu.mx/img/og-epo221.png'] }),
        ...(n.fecha_pub ? { datePublished: n.fecha_pub } : {}),
        ...(n.updated_at ? { dateModified: n.updated_at } : {}),
        mainEntityOfPage: `https://epo221.edu.mx/publico/noticias/${encodeURIComponent(params.slug)}`,
        publisher: { '@id': 'https://epo221.edu.mx/#escuela' },
      }} />
      <div className="text-xs text-gray-500">
        {n.fecha_pub && new Date(n.fecha_pub).toLocaleDateString('es-MX')}
      </div>
      <h1 className="font-serif text-4xl text-verde mt-2">{n.titulo}</h1>
      {n.resumen && <p className="text-lg text-gray-700 mt-3 italic">{n.resumen}</p>}
      {/* El contenido se guarda en markdown; sin este render se veían los
          caracteres `##` y `**` en crudo. */}
      <div className="mt-6">
        <ArticuloMarkdown md={n.contenido ?? ''} />
      </div>
    </article>
  );
}
