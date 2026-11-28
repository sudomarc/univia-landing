const securityFeatures = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M16 21h-8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2z" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    title: "Authentification robuste",
    description:
      "Connexion par email/mot de passe avec session cookie httpOnly, same-origin, Secure. Protection CSRF. Pas de jeton dans le localStorage. Déconnexion côté serveur effective.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Gestion des autorisations (RBAC)",
    description:
      "Registre actif app_user_roles avec rôles admin et dev. Middleware vérifie Auth puis registre. Routes DEV refusées aux ADMIN. Synchronisation app_metadata.role pour contrôle de connexion.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Validation serveur systématique",
    description:
      "Chaque scan QR est validé côté serveur : vérification du code, du cours actif, anti-doublon. Le client ne décide jamais seul. Réponse explicite : ok, doublon, cours ambigu, invalide, erreur.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Politiques RLS (Row Level Security)",
    description:
      "PostgreSQL avec RLS activé sur toutes les tables. Policies admin-only pour les opérations d'écriture. Données démo isolées (is_demo). Aucun droit anon. Privilèges authenticated cohérents sur tout le schéma.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        <path d="M12 22v-4" />
        <path d="M7 10l5 5 5-5" />
      </svg>
    ),
    title: "Protection des données scolaires",
    description:
      "Minimisation des données collectées (pas de photos élèves). QR code non prévisible (identifiant unique). Solde et statuts financiers dérivés, jamais stockés. Journal d'audit append-only pour les changements académiques.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-7 h-7">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Séparation des environnements",
    description:
      "Clés service_role Supabase uniquement côté serveur (jamais NEXT_PUBLIC_* ni EXPO_PUBLIC_*). Variables d'environnement distinctes dev/staging/prod. Migration DB contrôlée, revue humaine obligatoire avant déploiement.",
  },
];

export default function Security() {
  return (
    <section id="securite" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-surface" aria-labelledby="security-title">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 lg:mb-16 gap-4">
          <div className="flex items-center justify-center w-16 h-16 bg-success-bg rounded-full text-success" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M16 21h-8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2z" />
              <line x1="8" y1="7" x2="16" y2="7" />
            </svg>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Sécurité</p>
          <h2 id="security-title" className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
            Protection des données et des accès
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft">
            Architecture zéro confiance : validation serveur, politiques de base de données,
            séparation stricte des secrets, auditabilité complète.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
          {securityFeatures.map((feature, index) => (
            <article key={index} className="flex flex-col items-center text-center p-8 bg-bg border border-line rounded-xl hover:shadow-lg hover:border-line-soft transition-all duration-200 hover:-translate-y-0.5" role="listitem">
              <div className="flex items-center justify-center w-14 h-14 mb-6 bg-primary-soft rounded-xl text-primary" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-ink leading-snug">{feature.title}</h3>
              <p className="text-base leading-relaxed text-ink-soft">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}