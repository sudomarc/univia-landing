const appUrl = "https://univiaschool.vercel.app/login";
const repositoryUrl = "https://github.com/sudomarc/UNIVIA";

const capabilities = [
  {
    number: "01",
    icon: "scan",
    title: "Présences & cartes QR",
    status: "Socle existant",
    statusKind: "current",
    description:
      "Des cartes étudiantes imprimables, un scanner PWA et un historique des pointages pour mieux suivre la présence aux activités.",
  },
  {
    number: "02",
    icon: "users",
    title: "Dossiers & scolarité",
    status: "En consolidation",
    statusKind: "evolving",
    description:
      "Rassembler les informations utiles au suivi des étudiants, aux inscriptions et aux opérations quotidiennes de scolarité.",
  },
  {
    number: "03",
    icon: "book",
    title: "Organisation académique",
    status: "En consolidation",
    statusKind: "evolving",
    description:
      "Organiser les formations, les années et les périodes selon les réalités pédagogiques de chaque programme.",
  },
  {
    number: "04",
    icon: "file",
    title: "Admissions",
    status: "En consolidation",
    statusKind: "evolving",
    description:
      "Structurer le parcours candidat et préparer le suivi des dossiers, de leur réception jusqu’à la décision de l’établissement.",
  },
  {
    number: "05",
    icon: "wallet",
    title: "Finances étudiantes",
    status: "En consolidation",
    statusKind: "evolving",
    description:
      "Suivre les frais, les échéances et les règlements avec des opérations traçables et des responsabilités bien séparées.",
  },
  {
    number: "06",
    icon: "shield",
    title: "Espaces & accès",
    status: "En consolidation",
    statusKind: "evolving",
    description:
      "Préparer des espaces adaptés aux équipes et aux personnes concernées, selon leur rôle et les modules activés.",
  },
] as const;

const audiences = [
  {
    icon: "compass",
    title: "Direction",
    text: "Disposer d’une vue d’ensemble pour piloter l’établissement et suivre les décisions importantes.",
  },
  {
    icon: "folder",
    title: "Scolarité",
    text: "Retrouver les dossiers, les inscriptions et les informations académiques dans un cadre organisé.",
  },
  {
    icon: "wallet",
    title: "Comptabilité",
    text: "Contrôler les règlements et les soldes sans confondre les responsabilités financières des autres services.",
  },
  {
    icon: "chalk",
    title: "Enseignants",
    text: "Retrouver les groupes et les séances utiles à leurs activités, sans multiplier les démarches.",
  },
  {
    icon: "graduation",
    title: "Étudiants & candidats",
    text: "Bénéficier de démarches plus lisibles et d’informations mieux structurées au fil du parcours.",
  },
  {
    icon: "family",
    title: "Parents & tuteurs",
    text: "Envisager un accès encadré aux informations autorisées, avec vérification et respect de la confidentialité.",
  },
] as const;

const questions = [
  {
    question: "À quels établissements s’adresse UNIVIA ?",
    answer:
      "UNIVIA cible les établissements d’enseignement supérieur : universités, instituts universitaires et écoles supérieures. Le marché initial retenu est la Guinée, avec une prospection prioritaire à Conakry.",
  },
  {
    question: "Toutes les fonctionnalités présentées sont-elles déjà disponibles ?",
    answer:
      "Non. Le suivi des présences par QR constitue le socle historique du produit. Les domaines de scolarité, d’organisation académique, d’admission, de finances étudiantes et d’espaces utilisateurs sont en cours de consolidation. Leur disponibilité doit être confirmée pour chaque environnement avant tout déploiement.",
  },
  {
    question: "UNIVIA impose-t-il le système LMD à toutes les formations ?",
    answer:
      "Non. L’organisation pédagogique doit pouvoir s’adapter aux formations de l’établissement : LMD, BTS, cycles d’ingénierie ou organisation propre. Les règles académiques détaillées doivent être validées par les responsables concernés ; elles ne sont pas inventées par le logiciel.",
  },
  {
    question: "Faut-il remplacer immédiatement les outils déjà utilisés ?",
    answer:
      "Non. Une mise en place responsable commence par comprendre les pratiques et les données existantes. Le périmètre est défini avec l’établissement, puis les résultats sont contrôlés avant d’élargir les usages.",
  },
  {
    question: "Les paiements en ligne et les abonnements sont-ils déjà activés ?",
    answer:
      "Aucun moyen de paiement ni tarif universel n’est annoncé ici. Les modalités doivent être définies avec chaque établissement et les éventuelles intégrations externes doivent être vérifiées avant d’être proposées.",
  },
  {
    question: "Comment demander un accès ?",
    answer:
      "L’accès à l’application est réservé aux utilisateurs autorisés par leur établissement. Si vous ne disposez pas encore de compte, rapprochez-vous de votre administration avant d’utiliser la page de connexion.",
  },
] as const;

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 12h8M12 8v8",
    users: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6",
    book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22.5v-17ZM4 5.5v17M8 7h8M8 11h8",
    file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8",
    wallet: "M3 7V5a2 2 0 0 1 2-2h13M3 7h17a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7ZM16 14h.01",
    shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11ZM9 12l2 2 4-4",
    compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM15.5 8.5l-2 5-5 2 2-5 5-2Z",
    folder: "M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z",
    chalk: "M3 20h18M5 20V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v15M9 7h6M9 11h6M9 15h3",
    graduation: "m2 10 10-5 10 5-10 5-10-5ZM6 12v5c3.5 3 8.5 3 12 0v-5M22 10v6",
    family: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8a3 3 0 1 1-2.5 4.7M19 15a4 4 0 0 1 2 4v2",
    arrow: "M5 12h14M12 5l7 7-7 7",
    check: "m5 12 4 4L19 6",
    lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name] ?? paths.check} />
    </svg>
  );
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={inverse ? "brand brand-inverse" : "brand"} href="#accueil" aria-label="UNIVIA, accueil">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 34 34" fill="none">
          <path d="M8 7v11.5a9 9 0 0 0 18 0V7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 25h10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-name">univia<span>.</span></span>
    </a>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#plateforme">La plateforme</a>
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#pour-qui">Pour qui ?</a>
          <a href="#approche">Notre approche</a>
        </nav>
        <a className="header-action" href={appUrl} target="_blank" rel="noreferrer">
          Accéder à mon espace <Icon name="arrow" />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Ouvrir le menu de navigation">
            <span></span><span></span>
          </summary>
          <nav aria-label="Navigation mobile">
            <a href="#plateforme">La plateforme</a>
            <a href="#fonctionnalites">Fonctionnalités</a>
            <a href="#pour-qui">Pour qui ?</a>
            <a href="#approche">Notre approche</a>
            <a href="#faq">Questions fréquentes</a>
          </nav>
        </details>
      </div>
    </header>
  );
}

function DashboardIllustration() {
  return (
    <div className="hero-visual">
      <div className="visual-orbit visual-orbit-one"></div>
      <div className="visual-orbit visual-orbit-two"></div>
      <div className="dashboard-window">
        <div className="window-top">
          <div className="window-brand"><span className="mini-mark">u</span> univia</div>
          <span className="window-caption">APERÇU ILLUSTRATIF</span>
        </div>
        <div className="window-body">
          <aside className="mock-sidebar" aria-hidden="true">
            <span className="mock-side-line active"></span>
            <span className="mock-side-line"></span>
            <span className="mock-side-line"></span>
            <span className="mock-side-line short"></span>
            <span className="mock-side-line"></span>
          </aside>
          <div className="mock-content">
            <div className="mock-heading">
              <div><span className="mock-overline">ESPACE ÉTABLISSEMENT</span><strong>Vue du campus</strong></div>
              <span className="mock-date">Exemple</span>
            </div>
            <div className="mock-summary">
              <div className="mock-stat"><span>Présences</span><strong>Suivi par séance</strong><i className="stat-line green"></i></div>
              <div className="mock-stat"><span>Étudiants</span><strong>Dossiers organisés</strong><i className="stat-line blue"></i></div>
              <div className="mock-stat"><span>Activités</span><strong>Vue structurée</strong><i className="stat-line gold"></i></div>
            </div>
            <div className="mock-table">
              <div className="mock-table-head"><span>ACTIVITÉ</span><span>GROUPE</span><span>ÉTAT</span></div>
              <div className="mock-row"><span><b className="mock-dot"></b> Cours magistral</span><span>Licence · A</span><em className="mock-state ok">Suivi</em></div>
              <div className="mock-row"><span><b className="mock-dot blue-dot"></b> Travaux dirigés</span><span>Licence · B</span><em className="mock-state pending">En cours</em></div>
              <div className="mock-row"><span><b className="mock-dot gold-dot"></b> Atelier pratique</span><span>Cycle · C</span><em className="mock-state">Planifié</em></div>
            </div>
            <div className="mock-footnote">Structure de démonstration · données fictives</div>
          </div>
        </div>
      </div>
      <div className="qr-card">
        <div className="qr-code" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div><b>Carte étudiante</b><span>Identifiant QR</span></div>
        <span className="qr-check"><Icon name="check" /></span>
      </div>
      <div className="visual-note"><span className="visual-note-dot"></span> Un campus, des parcours, un suivi plus clair.</div>
    </div>
  );
}

export default function PublicLanding() {
  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu principal</a>
      <div className="announcement"><span>GUINÉE</span><i></i> Une plateforme pensée pour l’enseignement supérieur</div>
      <Header />
      <main id="main-content">
        <section className="hero-section" id="accueil" aria-labelledby="hero-title">
          <div className="hero-background-mark" aria-hidden="true">U</div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light"><span></span> Le numérique au service des campus</p>
              <h1 id="hero-title">L’université mieux organisée. <em>Les parcours mieux accompagnés.</em></h1>
              <p className="hero-lead">
                UNIVIA aide les établissements d’enseignement supérieur à structurer leurs opérations,
                à mieux suivre la vie du campus et à faire évoluer leurs services numériques sans perdre
                de vue les personnes qui les font vivre.
              </p>
              <div className="hero-actions">
                <a className="button button-accent" href="#plateforme">Découvrir UNIVIA <Icon name="arrow" /></a>
                <a className="text-link text-link-light" href={appUrl} target="_blank" rel="noreferrer">Accéder à mon espace <span>↗</span></a>
              </div>
              <div className="hero-proof">
                <div className="proof-symbol"><Icon name="graduation" /></div>
                <p><strong>Conçu pour l’enseignement supérieur</strong><span>Universités · Instituts · Écoles supérieures</span></p>
              </div>
            </div>
            <DashboardIllustration />
          </div>
          <div className="hero-bottom container">
            <span>01 / UNE PLATEFORME QUI GRANDIT AVEC LES ÉTABLISSEMENTS</span>
            <a href="#plateforme" aria-label="Faire défiler vers la présentation de la plateforme">Défiler <span>↓</span></a>
          </div>
        </section>

        <section className="intro-section section-space" id="plateforme" aria-labelledby="intro-title">
          <div className="container intro-grid">
            <div className="section-index"><span>01</span><i></i> NOTRE CONVICTION</div>
            <div className="intro-content">
              <p className="eyebrow">Une réalité connue sur les campus</p>
              <h2 id="intro-title">Le quotidien d’un établissement ne devrait pas dépendre de <em>fichiers dispersés et d’informations difficiles à retrouver.</em></h2>
              <div className="intro-bottom">
                <p>
                  Une inscription, une présence, un règlement ou une décision académique mobilisent
                  plusieurs personnes. Quand les informations circulent mal, les équipes perdent du temps
                  et les étudiants manquent de visibilité.
                </p>
                <p>
                  UNIVIA est construit pour rapprocher ces opérations dans un environnement numérique
                  cohérent, où chacun retrouve les informations utiles à son rôle.
                </p>
              </div>
            </div>
          </div>
          <div className="container value-strip">
            <div><span className="value-number">01</span><p><strong>Moins de dispersion</strong><small>Des informations structurées et plus faciles à retrouver.</small></p></div>
            <div><span className="value-number">02</span><p><strong>Des rôles plus clairs</strong><small>Chaque service intervient dans son propre périmètre.</small></p></div>
            <div><span className="value-number">03</span><p><strong>Une évolution progressive</strong><small>Les usages avancent au rythme des besoins et des validations.</small></p></div>
          </div>
        </section>

        <section className="capabilities-section section-space" id="fonctionnalites" aria-labelledby="capabilities-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Les domaines de la plateforme</p><h2 id="capabilities-title">Un même environnement.<br /><em>Des opérations mieux reliées.</em></h2></div>
              <p>UNIVIA rassemble une vision d’ensemble de la vie universitaire, tout en avançant par modules et en respectant les responsabilités de chaque service.</p>
            </div>
            <div className="capability-grid">
              {capabilities.map((item) => (
                <article className="capability-card" key={item.number}>
                  <div className="capability-top"><span className="capability-number">{item.number}</span><span className={`status-label status-${item.statusKind}`}>{item.status}</span></div>
                  <div className="capability-icon"><Icon name={item.icon} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-rule"></span>
                </article>
              ))}
            </div>
            <p className="capability-note"><span></span> Les statuts indiquent le niveau de maturité du périmètre produit, pas une garantie de disponibilité dans chaque établissement.</p>
          </div>
        </section>

        <section className="academic-section section-space" aria-labelledby="academic-title">
          <div className="container academic-grid">
            <div className="academic-copy">
              <p className="eyebrow">Une organisation qui respecte vos formations</p>
              <h2 id="academic-title">Le logiciel doit s’adapter à <em>la pédagogie de l’établissement.</em></h2>
              <p>
                Toutes les formations ne suivent pas le même rythme. UNIVIA vise une organisation
                configurable, capable de distinguer le catalogue des formations de leur structure
                pour chaque année académique.
              </p>
              <p>
                Les règles de progression, d’évaluation et de validation restent liées aux décisions
                pédagogiques prises par les responsables habilités.
              </p>
              <a className="inline-arrow" href="#approche">Voir notre approche <Icon name="arrow" /></a>
            </div>
            <div className="academic-visual">
              <div className="academic-visual-head"><span>STRUCTURES PÉDAGOGIQUES</span><span className="academic-small-mark">UNIVIA / 01</span></div>
              <div className="academic-model">
                <span className="model-index">A</span><div><b>Organisation LMD</b><small>Semestres · UE · EC</small></div><span className="model-arrow">↗</span>
              </div>
              <div className="academic-model">
                <span className="model-index">B</span><div><b>Cycles et formations</b><small>BTS · Ingénierie · Cycles propres</small></div><span className="model-arrow">↗</span>
              </div>
              <div className="academic-model">
                <span className="model-index">C</span><div><b>Organisation spécifique</b><small>Périodes et règles configurées</small></div><span className="model-arrow">↗</span>
              </div>
              <div className="academic-visual-foot"><Icon name="check" /> Une structure adaptée à chaque formation</div>
            </div>
          </div>
        </section>

        <section className="people-section section-space" id="pour-qui" aria-labelledby="people-title">
          <div className="container">
            <div className="section-heading people-heading">
              <div><p className="eyebrow">Une plateforme pour les personnes</p><h2 id="people-title">Derrière chaque dossier,<br /><em>il y a quelqu’un.</em></h2></div>
              <p>Une bonne organisation numérique ne se résume pas à des tableaux de bord. Elle doit aider les équipes à faire leur travail et rendre les démarches plus compréhensibles pour les personnes concernées.</p>
            </div>
            <div className="audience-grid">
              {audiences.map((audience, index) => (
                <article className="audience-card" key={audience.title}>
                  <div className="audience-icon"><Icon name={audience.icon} /></div>
                  <div><span className="audience-index">0{index + 1}</span><h3>{audience.title}</h3><p>{audience.text}</p></div>
                </article>
              ))}
            </div>
            <p className="audience-footnote">Les espaces personnels et les accès associés sont déployés selon la maturité des modules, les autorisations et le périmètre convenu avec l’établissement.</p>
          </div>
        </section>

        <section className="security-section section-space" aria-labelledby="security-title">
          <div className="container security-panel">
            <div className="security-art" aria-hidden="true">
              <div className="security-ring ring-one"></div><div className="security-ring ring-two"></div>
              <div className="security-lock"><Icon name="lock" /></div>
              <span className="security-art-label">CONFIANCE / RESPONSABILITÉ</span>
            </div>
            <div className="security-copy">
              <p className="eyebrow eyebrow-light">La confiance se construit</p>
              <h2 id="security-title">Les bonnes informations, <em>aux bonnes personnes.</em></h2>
              <p>
                Les données universitaires ne sont pas des informations publiques. Le modèle cible
                d’UNIVIA sépare les établissements et encadre les accès selon le rôle, le périmètre
                autorisé et les modules activés.
              </p>
              <ul>
                <li><Icon name="check" /> Séparation des espaces par établissement</li>
                <li><Icon name="check" /> Responsabilités définies par rôle</li>
                <li><Icon name="check" /> Traçabilité des opérations sensibles</li>
              </ul>
              <p className="security-disclaimer">Ces principes décrivent les exigences de conception. Ils ne constituent pas une certification ni une déclaration de conformité réglementaire.</p>
            </div>
          </div>
        </section>

        <section className="approach-section section-space" id="approche" aria-labelledby="approach-title">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Une mise en place responsable</p><h2 id="approach-title">Comprendre avant de <em>déployer.</em></h2></div>
              <p>Chaque établissement possède ses habitudes, son organisation et ses règles. Le déploiement doit partir de cette réalité, pas d’un modèle imposé.</p>
            </div>
            <div className="approach-steps">
              <article><span>01</span><h3>Écouter les équipes</h3><p>Comprendre les processus actuels avec la Direction, la Scolarité, la Comptabilité et les utilisateurs concernés.</p></article>
              <article><span>02</span><h3>Définir le périmètre</h3><p>Valider les données, les règles, les responsabilités et les fonctions réellement nécessaires au démarrage.</p></article>
              <article><span>03</span><h3>Avancer par étapes</h3><p>Accompagner les utilisateurs, contrôler les résultats et élargir le périmètre seulement lorsque les bases sont fiables.</p></article>
            </div>
          </div>
        </section>

        <section className="roadmap-section" aria-labelledby="roadmap-title">
          <div className="container roadmap-grid">
            <div><p className="eyebrow">Transparence sur le produit</p><h2 id="roadmap-title">Un produit qui avance.<br /><em>Sans promesses artificielles.</em></h2></div>
            <div className="roadmap-copy">
              <p>
                Le socle historique d’UNIVIA porte sur les cartes QR et le suivi des présences.
                Les autres domaines — scolarité, organisation académique, admissions, finances
                étudiantes et services SaaS — font l’objet d’un travail de consolidation et de validation.
              </p>
              <p>
                La disponibilité exacte dépend de la version déployée, des migrations et des
                validations réalisées. Avant tout pilote, le périmètre fonctionnel et les prérequis
                techniques doivent être confirmés avec l’établissement.
              </p>
              <a className="inline-arrow" href={repositoryUrl} target="_blank" rel="noreferrer">Consulter le projet UNIVIA <Icon name="arrow" /></a>
            </div>
          </div>
        </section>

        <section className="faq-section section-space" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="faq-intro"><p className="eyebrow">Questions fréquentes</p><h2 id="faq-title">Les réponses <em>essentielles.</em></h2><p>Une question n’est pas couverte ici ? Commencez par consulter le périmètre et l’état réel du produit avec votre établissement.</p></div>
            <div className="faq-list">
              {questions.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="cta-title">
          <div className="container final-cta-inner">
            <div><p className="eyebrow eyebrow-light">Faire évoluer le quotidien du campus</p><h2 id="cta-title">Faire évoluer le campus <em>commence par un cadre clair.</em></h2><p>Découvrez le socle actuel d’UNIVIA, les domaines en cours de consolidation et les principes qui guident son évolution avec les établissements.</p></div>
            <div className="final-cta-actions">
              <a className="button button-accent" href={appUrl} target="_blank" rel="noreferrer">Accéder à mon espace <Icon name="arrow" /></a>
              <a className="text-link text-link-light" href={repositoryUrl} target="_blank" rel="noreferrer">Explorer le projet <span>↗</span></a>
            </div>
          </div>
          <div className="cta-watermark" aria-hidden="true">U</div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><Brand inverse /><p>Une plateforme numérique pour accompagner l’organisation et les services des établissements d’enseignement supérieur.</p><span>Conakry · Guinée</span></div>
          <div className="footer-column"><b>Explorer</b><a href="#plateforme">La plateforme</a><a href="#fonctionnalites">Fonctionnalités</a><a href="#pour-qui">Les utilisateurs</a><a href="#approche">Notre approche</a></div>
          <div className="footer-column"><b>Informations</b><a href="#faq">Questions fréquentes</a><a href={repositoryUrl} target="_blank" rel="noreferrer">Projet GitHub ↗</a><a href={appUrl} target="_blank" rel="noreferrer">Espace utilisateurs ↗</a></div>
          <div className="footer-note"><span>UNIVIA / 2026</span><p>Un outil n’a de valeur que s’il facilite le travail de celles et ceux qui le font vivre.</p></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} UNIVIA. Tous droits réservés.</span><span>Enseignement supérieur · Guinée</span></div>
      </footer>
    </>
  );
}
