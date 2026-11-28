import { headers } from 'next/headers';

const SITIO = 'https://epo221.edu.mx';

type Config = {
  nombre_escuela?: string | null; cct?: string | null; direccion?: string | null;
  telefono?: string | null; email?: string | null; logo_url?: string | null;
  facebook_url?: string | null; instagram_url?: string | null; tiktok_url?: string | null;
  youtube_url?: string | null; spotify_url?: string | null;
} | null;

/**
 * Datos estructurados (schema.org) para buscadores. El JSON se escapa para que
 * ningún texto capturado en el CMS pueda cerrar la etiqueta <script>, y lleva el
 * nonce de la CSP aunque un bloque de datos no se ejecute.
 */
export async function JsonLd({ data }: { data: Record<string, unknown> }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Ficha institucional. Solo publica los campos que la escuela ya capturó. */
export function organizacionEscolar(cfg: Config) {
  const logo = cfg?.logo_url
    ? (cfg.logo_url.startsWith('http') ? cfg.logo_url : SITIO + cfg.logo_url)
    : `${SITIO}/img/logo-epo221.png`;
  const redes = [cfg?.facebook_url, cfg?.instagram_url, cfg?.tiktok_url, cfg?.youtube_url, cfg?.spotify_url]
    .filter((u): u is string => !!u && /^https?:\/\//.test(u));
  return {
    '@context': 'https://schema.org',
    '@type': 'HighSchool',
    '@id': `${SITIO}/#escuela`,
    name: cfg?.nombre_escuela || 'Escuela Preparatoria Oficial No. 221 "Nicolás Bravo"',
    alternateName: 'EPO 221',
    url: `${SITIO}/publico`,
    logo,
    image: `${SITIO}/img/og-epo221.png`,
    ...(cfg?.cct ? { identifier: { '@type': 'PropertyValue', propertyID: 'CCT', value: cfg.cct } } : {}),
    ...(cfg?.direccion ? { address: { '@type': 'PostalAddress', streetAddress: cfg.direccion, addressCountry: 'MX' } } : {}),
    ...(cfg?.telefono ? { telephone: cfg.telefono } : {}),
    ...(cfg?.email ? { email: cfg.email } : {}),
    ...(redes.length ? { sameAs: redes } : {}),
  };
}
