"use client";

import styles from "@/app/page.module.css";

export default function PreviewImage() {
  return (
    <img 
      src="/dashboard.png" 
      alt="HookLab AI Dashboard Preview" 
      className={styles.mockupImage} 
      onError={(e) => {
        e.currentTarget.style.display = 'none';
        e.currentTarget.parentElement?.classList.add(styles.mockupFallback);
      }}
    />
  );
}
