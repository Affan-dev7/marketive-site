import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import pageStyles from "../work/work.module.css";
import styles from "./about.module.css";
import { values, stats } from "./data";

export const metadata: Metadata = {
  title: "About · Northbeam",
  description: "Northbeam exists because great clinics, salons, and local businesses deserve the same quality of web, ads, and content that big brands get.",
};

export default function AboutPage() {
  return (
    <div className={pageStyles.page}>
      <SiteNav active="about" />

      <header className={styles.header}>
        <div className={styles.headerGlow} />
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Built for the businesses on your street.</h1>
          <p className={styles.subtitle}>
            Northbeam exists because great clinics, salons, and local businesses deserve the same quality of web,
            ads, and content that big brands get — without hiring five different people to get it.
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.teamSection}>
          <div className={styles.teamImage}>
            <ImagePlaceholder label="Drop a team or studio photo" />
          </div>
          <div>
            <h2 className={styles.teamHeading}>One small team, senior only.</h2>
            <p className={styles.teamText}>
              No account managers passing notes, no juniors learning on your budget. When you work with Northbeam,
              the people you meet on the first call are the people doing the work.
            </p>
            <p className={styles.teamTextSecond}>
              We keep our client list short on purpose — enough to stay sharp, few enough that your project never
              sits in a queue.
            </p>
          </div>
        </section>

        <section>
          <h2 className={styles.valuesHeading}>What we believe.</h2>
          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.num} className={styles.valueCard}>
                <span className={styles.valueNum}>{v.num}</span>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.statsSection}>
          {stats.map((s) => (
            <div key={s.label}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </section>
      </main>

      <section className={styles.closingCta}>
        <div className={styles.closingCtaGlow} />
        <div className={styles.closingCtaInner}>
          <h2 className={styles.closingCtaTitle}>Let&apos;s build yours.</h2>
          <p className={styles.closingCtaSubtitle}>
            A short call is all it takes to find out what would move the needle for your business.
          </p>
          <div className={styles.closingCtaButtonWrap}>
            <Link href="/services#cta" className={styles.closingCtaButton}>
              Start a project
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
