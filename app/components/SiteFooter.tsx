import styles from "./SiteChrome.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <span className={styles.footerText}>© 2026 Northbeam. All rights reserved.</span>
      <span className={styles.footerText}>Websites · Ads · Brand · Content</span>
    </footer>
  );
}
