import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";
import pageStyles from "../work/work.module.css";
import styles from "./services.module.css";
import { categories, whyPoints, steps, WHATSAPP_URL, type DotShape } from "./data";

export const metadata: Metadata = {
  title: "Services · Northbeam",
  description: "From your website to your ads to your content, we handle it all so you don't have to juggle five different people.",
};

const SHAPE_CLASS: Record<DotShape, string> = {
  circle: styles.dotCircle,
  diamond: styles.dotDiamond,
  square: styles.dotSquare,
};

export default function ServicesPage() {
  return (
    <div className={pageStyles.page}>
      <SiteNav active="services" />

      <header className={styles.header}>
        <div className={styles.headerGlow} />
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Services
        </div>
        <h1 className={styles.title}>Everything your business needs, under one roof.</h1>
        <p className={styles.subtitle}>
          From your website to your ads to your content, we handle it all so you don&apos;t have to juggle five
          different people.
        </p>
        <div className={styles.headerCtaWrap}>
          <Link href="/services#cta" className={styles.primaryButton}>
            Start a project
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        {categories.map((cat) => (
          <section key={cat.num} className={styles.categorySection}>
            <div className={styles.categoryHeader}>
              <div className={styles.categoryHeaderRow}>
                <span className={styles.categoryNum}>{cat.num}</span>
                <h2 className={styles.categoryName}>{cat.name}</h2>
              </div>
              <p className={styles.categoryPromise}>{cat.promise}</p>
            </div>
            {cat.services.map((svc) => (
              <article key={svc.title} className={styles.serviceCard}>
                <div className={styles.serviceIconBox}>
                  <span className={`${styles.serviceIconDot} ${SHAPE_CLASS[svc.shape]}`} />
                </div>
                <h3 className={styles.serviceTitle}>{svc.title}</h3>
                <p className={styles.serviceDesc}>{svc.desc}</p>
              </article>
            ))}
          </section>
        ))}

        <section className={styles.whySection}>
          <div className={styles.whyGlow} />
          <div className={styles.whyIntro}>
            <h2 className={styles.whyHeading}>Why one agency beats five freelancers.</h2>
            <p className={styles.whySubtitle}>
              Your website, ads, brand, and content — all built by one team that talks to each other.
            </p>
          </div>
          <div className={styles.whyGrid}>
            {whyPoints.map((pt) => (
              <div key={pt.title} className={styles.whyCard}>
                <div className={styles.whyIconBox}>
                  <span className={`${styles.whyIconDot} ${SHAPE_CLASS[pt.shape]}`} />
                </div>
                <h3 className={styles.whyTitle}>{pt.title}</h3>
                <p className={styles.whyDesc}>{pt.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className={styles.processIntro}>
            <h2 className={styles.processHeading}>How we work.</h2>
            <p className={styles.processSubtitle}>
              Simple, transparent, and built around your business — not the other way round.
            </p>
          </div>
          <div className={styles.processGrid}>
            {steps.map((step) => (
              <div key={step.num} className={styles.processStep}>
                <span className={styles.stepNum}>{step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <section id="cta" className={styles.closingCta}>
        <div className={styles.closingCtaGlow} />
        <div className={styles.closingCtaInner}>
          <h2 className={styles.closingCtaTitle}>Not sure where to start?</h2>
          <p className={styles.closingCtaSubtitle}>
            Tell us about your business and we&apos;ll suggest what actually moves the needle. No pressure.
          </p>
          <div className={styles.closingCtaButtons}>
            <Link href="/services#cta" className={styles.primaryButton}>
              Start a project
            </Link>
            <a href={WHATSAPP_URL} className={styles.whatsappButton} target="_blank" rel="noopener noreferrer">
              <span className={styles.whatsappDot} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
