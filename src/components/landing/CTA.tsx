import Link from "next/link";
import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="cta-title">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <p className={styles.eyebrow}>Accès et prochaines étapes</p>
            <h2 id="cta-title" className={styles.title}>
              Accédez à votre espace UNIVIA
            </h2>
            <p className={styles.subtitle}>
              UNIVIA accompagne le pointage par carte QR et la consultation des présences.
              L’accès est réservé aux utilisateurs autorisés et dépend des droits attribués
              par leur établissement.
            </p>
          </div>
          <div className={styles.actions}>
            <Link href="https://univiaschool.vercel.app/login" className={`${styles.btn} ${styles.btnPrimary}`}>
              Accéder à mon espace
            </Link>
            <Link href="#fonctionnalites" className={`${styles.btn} ${styles.btnSecondary}`}>
              Explorer les fonctionnalités
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}