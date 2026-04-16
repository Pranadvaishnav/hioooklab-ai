import Image from "next/image";
import WaitlistForm from "@/components/WaitlistForm";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Navigation / Header */}
      <header className={styles.header}>
        <div className="container">
          <div className={styles.logo}>HookLab AI</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`section ${styles.heroSection}`}>
        <div className="container text-center">
          <h1 className={`heading-xl mb-8 animate-fade-in`}>
            Stop Getting Ignored in the <br />
            <span className="gradient-text">First 3 Seconds</span>
          </h1>
          <p className={`text-muted mb-12 animate-fade-in delay-1 ${styles.heroSub}`}>
            HookLab AI helps you create better video hooks so people actually watch your content.
          </p>
          <div className="animate-fade-in delay-2">
            <WaitlistForm />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className={`section ${styles.problemSection}`}>
        <div className="container text-center">
          <h2 className="heading-lg mb-8">Most Videos Fail Before They Even Start</h2>
          <div className={styles.problemBox}>
            <p className="text-muted">
              People scroll fast. <br />
              Bad hooks = low engagement. <br />
              Creators don't know what works until it's too late.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className={`section`}>
        <div className="container text-center">
          <h2 className="heading-lg mb-12">Fix Your Hook in Seconds</h2>
          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>1</div>
              <h3>Upload Video</h3>
              <p className="text-muted">Drop your video or script into our platform.</p>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>2</div>
              <h3>Get Suggestions</h3>
              <p className="text-muted">AI analyzes your content and suggests high-retention hooks.</p>
            </div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>3</div>
              <h3>Apply Instantly</h3>
              <p className="text-muted">Choose the best hook and export your optimized video.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`section ${styles.featuresSection}`}>
        <div className="container">
          <div className={styles.featuresLayout}>
            <div className={styles.featuresText}>
              <h2 className="heading-lg mb-8">Built for Short-Form Growth</h2>
              <ul className={styles.featureList}>
                <li>
                  <span className={styles.check}>✓</span> AI-generated hook ideas tailored to your niche
                </li>
                <li>
                  <span className={styles.check}>✓</span> Caption improvements for maximum readability
                </li>
                <li>
                  <span className={styles.check}>✓</span> Multiple variations to choose from
                </li>
                <li>
                  <span className={styles.check}>✓</span> Optimized for TikTok, Reels, and Shorts
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className={`section`}>
        <div className="container text-center">
          <div className={styles.previewContainer}>
            {/* We will use a placeholder or the generated mockup here */}
            <div className={styles.mockupWrapper}>
              <img 
                src="/dashboard.png" 
                alt="HookLab AI Dashboard Preview" 
                className={styles.mockupImage} 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add(styles.mockupFallback);
                }}
              />
              <div className={styles.fallbackText}>Product Preview UI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className={`section ${styles.waitlistSection}`}>
        <div className="container text-center">
          <h2 className="heading-lg mb-8">Be First to Try HookLab AI</h2>
          <WaitlistForm />
          <p className={`text-muted mt-4 ${styles.spamNote}`}>No spam. Early access only.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container text-center">
          <div className={styles.logo}>HookLab AI</div>
          <p className="text-muted mt-2">Create better hooks. Grow faster.</p>
          <p className={styles.copyright}>© {new Date().getFullYear()} HookLab AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
