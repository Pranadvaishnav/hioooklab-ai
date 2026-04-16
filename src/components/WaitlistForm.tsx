"use client";

import { useState } from "react";
import styles from "./WaitlistForm.module.css";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  if (submitted) {
    return (
      <div className={styles.successMessage}>
        <p>🎉 You're on the list! Keep an eye on your inbox.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.formGroup}>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-field"
        required
      />
      <button type="submit" className="btn-accent">
        Join Waitlist
      </button>
    </form>
  );
}
