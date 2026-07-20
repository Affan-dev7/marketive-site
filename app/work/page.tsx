import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { projects } from "./projects";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work · Northbeam",
  description: "Real businesses, real bookings. A few recent projects and what they did for the numbers.",
};

export default function WorkPage() {
  return (
    <div className={styles.page}>
      <SiteNav active="work" />

      <header className={styles.header}>
        <div className={styles.headerGlow} />
        <h1 className={styles.title}>Work that pays for itself.</h1>
        <p className={styles.subtitle}>
          Real businesses, real bookings. A few recent projects and what they did for the numbers.
        </p>
      </header>

      <main className={styles.grid}>
        {projects.map((p) => (
          <article key={p.slotId} className={styles.card}>
            <div className={styles.cardImage}>
              <ImagePlaceholder label={p.placeholder} />
            </div>
            <div className={styles.cardBody}>
              <div className={styles.cardMeta}>
                <span className={styles.cardType}>{p.type}</span>
                <span className={styles.cardDot} />
                <span className={styles.cardServices}>{p.services}</span>
              </div>
              <h2 className={styles.cardTitle}>{p.name}</h2>
              <p className={styles.cardDesc}>{p.desc}</p>
              <div className={styles.cardStats}>
                <div>
                  <div className={styles.statValue}>{p.stat1}</div>
                  <div className={styles.statLabel}>{p.stat1Label}</div>
                </div>
                <div>
                  <div className={styles.statValue}>{p.stat2}</div>
                  <div className={styles.statLabel}>{p.stat2Label}</div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </main>

      <section className={styles.ctaSection}>
        <div className={styles.ctaGlow} />
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Want results like these?</h2>
          <p className={styles.ctaSubtitle}>
            Tell us about your business and we&apos;ll show you what&apos;s possible.
          </p>
          <div className={styles.ctaButtonWrap}>
            <Link href="/services#cta" className={styles.ctaButton}>
              Start a project
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
