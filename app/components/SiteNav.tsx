import Link from "next/link";
import styles from "./SiteChrome.module.css";

export type NavPage = "work" | "services" | "about";

const NAV_LINKS: ReadonlyArray<{ key: NavPage; href: string; label: string }> = [
  { key: "work", href: "/work", label: "Work" },
  { key: "services", href: "/services", label: "Services" },
  { key: "about", href: "/about", label: "About" },
];

interface SiteNavProps {
  active: NavPage;
}

export function SiteNav({ active }: SiteNavProps) {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        <span className={styles.logoMark} />
        <span className={styles.logoText}>Northbeam</span>
      </Link>
      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            className={link.key === active ? styles.linkActive : styles.link}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/services#cta" className={styles.cta}>
          Start a project
        </Link>
      </div>
    </nav>
  );
}
