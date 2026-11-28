const videos = [
  {
    id: "presentation",
    title: "Présentation générale d'UNIVIA",
    description: "Découvrez le système complet : dashboard direction, scanner QR, gestion des présences et modules administratifs.",
    thumbnail: "/videos/presentation-thumb.jpg",
    src: "/videos/presentation.mp4",
    duration: "3:42",
  },
  {
    id: "scanner",
    title: "Fonctionnement du scanner QR",
    description: "Démonstration du pointage en temps réel : scan, identification élève, confirmation et synchronisation.",
    thumbnail: "/videos/scanner-thumb.jpg",
    src: "/videos/scanner.mp4",
    duration: "2:15",
  },
  {
    id: "dashboard",
    title: "Consultation du dashboard",
    description: "Navigation dans le tableau de bord : indicateurs, registres, filtres, exports et impression.",
    thumbnail: "/videos/dashboard-thumb.jpg",
    src: "/videos/dashboard.mp4",
    duration: "4:08",
  },
  {
    id: "presences",
    title: "Gestion des présences",
    description: "Suivi des absences, saisie manuelle, historique élève et génération des listes d'absences.",
    thumbnail: "/videos/presences-thumb.jpg",
    src: "/videos/presences.mp4",
    duration: "3:26",
  },
];

export default function VideoSection() {
  return (
    <section id="videos" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-bg" aria-labelledby="videos-title">
      <div className="max-w-7xl mx-auto">
        <header className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Démonstration
          </p>
          <h2 id="videos-title" className="mb-4 text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            Découvrez UNIVIA en action
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            Des vidéos courtes pour comprendre chaque aspect du système en quelques minutes.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" role="list">
          {videos.map((video) => (
            <article key={video.id} className="bg-surface border border-line rounded-xl overflow-hidden hover:shadow-lg hover:border-line-soft transition-all duration-200 hover:-translate-y-0.5" role="listitem">
              <div className="relative aspect-video bg-[#1a1e24] overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1e24] to-[#242a34] z-10 transition-opacity duration-300 group-hover/opacity:90" aria-hidden="true">
                  <button className="flex items-center justify-center w-20 h-20 bg-white/95 text-primary rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-200" aria-label={`Lire la vidéo : ${video.title}`}>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 ml-1" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                  <div className="absolute bottom-4 right-4 z-20">
                    <span className="inline-flex items-center px-2 py-1 bg-black/80 text-white text-xs font-semibold font-mono rounded-full">
                      {video.duration}
                    </span>
                  </div>
                </div>
                <video
                  className="absolute inset-0 w-full h-full object-cover z-0"
                  poster={video.thumbnail}
                  preload="metadata"
                  playsInline
                  muted
                  aria-label={`Vidéo : ${video.title}`}
                >
                  <source src={video.src} type="video/mp4" />
                  <track kind="captions" src={`${video.src}.vtt`} srcLang="fr" label="Français" default />
                  <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-ink-soft bg-[#1a1e24] z-10">
                    Votre navigateur ne supporte pas la lecture vidéo.
                    <a href={video.src} download className="text-primary underline">Télécharger la vidéo</a>
                  </p>
                </video>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold text-ink leading-snug">{video.title}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{video.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12" aria-live="polite">
          <div className="flex flex-col items-center gap-4 p-8 text-center bg-surface border border-dashed border-line rounded-xl text-ink-soft">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-12 h-12 text-ink-faint" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="max-w-xl text-base leading-relaxed">
              Les vidéos de démonstration seront ajoutées prochainement.
              Cette section est prête à les accueillir dès leur disponibilité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}