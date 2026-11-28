"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[-200px] right-[-150px] w-[500px] h-[500px] rounded-full bg-primary-soft/60 opacity-60" />
        <div className="absolute bottom-[-150px] left-[-100px] w-[400px] h-[400px] rounded-full bg-secondary-soft/50 opacity-50" />
      </div>

      <div className="relative z-1 max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-center md:text-left max-w-2xl mx-auto md:mx-0">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
              Système de gestion des présences scolaires
            </p>
            <h1 id="hero-title" className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-ink">
              Le suivi des présences scolaires, simplement et intelligemment.
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-ink-soft max-w-xl mx-auto md:mx-0">
              UNIVIA modernise le pointage scolaire grâce aux cartes QR code, au
              suivi en temps réel des présences et à un tableau de bord centralisé
              pour les établissements.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Link
                href="#fonctionnalites"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-xl bg-primary text-white shadow-sm hover:bg-primary-hover transition-all min-h-touch"
              >
                Découvrir UNIVIA
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-xl bg-transparent text-primary border-2 border-primary hover:bg-primary-soft transition-all min-h-touch"
              >
                Accéder à mon espace
              </Link>
            </div>
          </div>

          <div className="relative" aria-hidden="true">
            <div className="relative">
              <div className="bg-white rounded-xl shadow-lg border border-line overflow-hidden max-w-2xl mx-auto transform perspective-1000 rotate-y-[-5deg] rotate-x-[5deg] origin-bottom">
                <div className="h-10 bg-surface-soft border-b border-line flex items-center px-4">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
                <div className="p-6 bg-bg">
                  <div className="flex items-center justify-between pb-4 border-b border-line">
                    <span className="text-lg font-bold text-ink">Dashboard Direction</span>
                    <div className="flex gap-2">
                      <span className="w-8 h-8 rounded-lg bg-surface border border-line" />
                      <span className="w-8 h-8 rounded-lg bg-surface border border-line" />
                      <span className="w-20 h-8 rounded-lg bg-primary" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white border border-line rounded-xl p-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft block mb-1">Effectif</span>
                      <span className="text-3xl font-bold text-primary font-mono tabular-nums">1 247</span>
                    </div>
                    <div className="bg-white border border-line rounded-xl p-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft block mb-1">Présents</span>
                      <span className="text-3xl font-bold text-primary font-mono tabular-nums">1 156</span>
                    </div>
                    <div className="bg-white border border-line rounded-xl p-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft block mb-1">Scans</span>
                      <span className="text-3xl font-bold text-primary font-mono tabular-nums">98</span>
                    </div>
                    <div className="bg-white border border-line rounded-xl p-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft block mb-1">Cours</span>
                      <span className="text-3xl font-bold text-primary font-mono tabular-nums">24</span>
                    </div>
                  </div>
                  <div className="bg-white border border-line rounded-xl overflow-hidden">
                    <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_1fr] gap-4 p-4 bg-surface-soft text-xs font-semibold uppercase tracking-wider text-ink-soft border-b border-line">
                      <span>Classe</span>
                      <span>Cours</span>
                      <span>Salle</span>
                      <span>Horaire</span>
                      <span>Présents</span>
                      <span>Absents</span>
                    </div>
                    <div className="divide-y divide-line">
                      <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_1fr] gap-4 p-4 text-sm items-center">
                        <span>6ème A</span>
                        <span>Mathématiques</span>
                        <span>Salle 101</span>
                        <span>08:00-09:00</span>
                        <span className="text-success font-semibold">42/45</span>
                        <span className="text-danger font-semibold">3</span>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_1fr] gap-4 p-4 text-sm items-center">
                        <span>Terminale S</span>
                        <span>Physique</span>
                        <span>Labo 2</span>
                        <span>09:00-10:00</span>
                        <span className="text-success font-semibold">28/30</span>
                        <span className="text-danger font-semibold">2</span>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_1fr] gap-4 p-4 text-sm items-center">
                        <span>4ème B</span>
                        <span>Français</span>
                        <span>Salle 204</span>
                        <span>10:00-11:00</span>
                        <span className="text-success font-semibold">35/38</span>
                        <span className="text-danger font-semibold">3</span>
                      </div>
                      <div className="grid grid-cols-[1.2fr_1.5fr_1fr_1fr_1fr_1fr] gap-4 p-4 text-sm items-center">
                        <span>5ème C</span>
                        <span>Histoire-Géo</span>
                        <span>Salle 108</span>
                        <span>11:00-12:00</span>
                        <span className="text-success font-semibold">40/42</span>
                        <span className="text-danger font-semibold">2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block absolute bottom-[-40px] right-[-60px] max-w-xs transform perspective-1000 rotate-y-[10deg] -rotate-x-[5deg] origin-bottom z-[-1]">
                <div className="h-9 bg-primary rounded-t-xl flex items-center justify-center px-4">
                  <span className="text-sm font-semibold text-white">Scanner QR</span>
                </div>
                <div className="bg-scan-bg rounded-b-xl border border-line border-t-0 overflow-hidden">
                  <div className="flex flex-col items-center p-6 gap-6">
                    <div className="relative w-full aspect-square bg-[#0d1318] rounded-xl border-2 border-line overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <svg viewBox="0 0 120 120" className="w-48 h-48 text-white/40 animate-[pulse-slow_2s_ease-in-out_infinite]">
                          <path
                            d="M20 20h30M20 20v30M70 20h-30M70 20v30M20 100h30M20 100v-30M70 100h-30M70 100v-30"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full p-4 bg-white rounded-xl shadow-sm">
                      <div className="w-12 h-12 rounded-full bg-primary-soft flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-base font-semibold text-ink truncate">Mamadou Diallo</div>
                        <div className="text-sm text-ink-soft">6ème A • Mathématiques</div>
                      </div>
                      <span className="px-2 py-1 text-xs font-semibold bg-success-bg text-success-ink rounded-full">Présence confirmée</span>
                    </div>
                    <div className="flex justify-around w-full pt-4 border-t border-white/10">
                      <button className="w-11 h-11 rounded-full bg-transparent border-none flex items-center justify-center" aria-label="Accueil">
                        <svg className="w-6 h-6 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12" /></svg>
                      </button>
                      <button className="w-11 h-11 rounded-full bg-primary flex items-center justify-center" aria-label="Scanner">
                        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
                      </button>
                      <button className="w-11 h-11 rounded-full bg-transparent border-none flex items-center justify-center" aria-label="Historique">
                        <svg className="w-6 h-6 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12M8 11h8M8 15h8M8 7h8" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-ink-faint animate-[bounce_2s_ease-in-out_infinite]" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}