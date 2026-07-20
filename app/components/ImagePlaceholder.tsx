import styles from "./ImagePlaceholder.module.css";

interface ImagePlaceholderProps {
  label: string;
}

export function ImagePlaceholder({ label }: ImagePlaceholderProps) {
  return (
    <div className={styles.placeholder}>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
