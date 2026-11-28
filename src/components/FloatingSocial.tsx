type Props = {
  facebook?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  spotify?: string | null;
  youtube?: string | null;
  whatsapp?: string | null;
};

// Iconos SVG inline (24x24 viewBox, se escalan vía className)
const FB = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
  </svg>
);
const IG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4A5.8 5.8 0 0 1 16.2 22H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6ZM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
  </svg>
);
const TT = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M19.6 8.3a6.4 6.4 0 0 1-3.7-1.2v7.2a5.4 5.4 0 1 1-5.4-5.4c.2 0 .4 0 .6.05v2.8a2.7 2.7 0 1 0 2 2.6V2h2.8a3.7 3.7 0 0 0 3.7 3.3v3Z" />
  </svg>
);
const SP = (
  // Spotify
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.43a.62.62 0 0 1-.86.21c-2.35-1.44-5.3-1.76-8.79-.96a.63.63 0 0 1-.28-1.22c3.82-.87 7.1-.5 9.73 1.11.3.18.39.57.2.86Zm1.23-2.74a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.14-.56 11.23 1.33.37.23.48.71.26 1.07Zm.1-2.85c-3.22-1.91-8.54-2.09-11.61-1.16a.94.94 0 1 1-.55-1.8c3.52-1.07 9.39-.86 13.09 1.34a.94.94 0 1 1-.93 1.62Z" />
  </svg>
);
const YT = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.75 15.5v-7l6.5 3.5-6.5 3.5Z" />
  </svg>
);

const WA = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.85 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31c-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.73 2.64 4.2 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.1-.23-.17-.47-.29Z" />
  </svg>
);

export function FloatingSocial({ facebook, instagram, tiktok, spotify, youtube, whatsapp }: Props) {
  const links = [
    // WhatsApp va primero: es el canal de contacto directo con la escuela.
    { href: whatsapp,  label: 'WhatsApp de la escuela', icon: WA, bg: 'bg-[#25D366]' },
    { href: facebook,  label: 'Facebook',  icon: FB, bg: 'bg-[#1877F2]' },
    { href: instagram, label: 'Instagram', icon: IG, bg: 'bg-linear-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]' },
    { href: tiktok,    label: 'TikTok',    icon: TT, bg: 'bg-black' },
    { href: spotify,   label: 'Spotify',   icon: SP, bg: 'bg-[#1DB954]' },
    { href: youtube,   label: 'YouTube',   icon: YT, bg: 'bg-[#FF0000]' },
  ].filter((l) => !!l.href);

  if (links.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-3 md:bottom-6 md:right-5 z-40 flex flex-col gap-2 md:gap-3">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href!}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          title={l.label}
          className={`${l.bg} text-white w-11 h-11 md:w-14 md:h-14 [&_svg]:w-5 [&_svg]:h-5 md:[&_svg]:w-7 md:[&_svg]:h-7 rounded-full shadow-xl shadow-black/20 flex items-center justify-center hover:scale-110 hover:shadow-2xl transition ring-2 ring-white/50`}
        >
          {l.icon}
        </a>
      ))}
    </div>
  );
}
