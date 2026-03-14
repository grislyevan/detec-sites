export function Hero() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero section-dark" aria-label="Hero">
      <div className="section-inner hero-inner">
        <h1 className="hero-headline">
          See what AI agents do. Govern what they're allowed to.
        </h1>
        <p className="hero-subtext">
          Detec gives you visibility and control over AI agents in your stack—so you can close the control gap before it closes you.
        </p>
        <div className="hero-cta">
          <button type="button" className="btn-primary" onClick={scrollToWaitlist}>
            Join the waitlist
          </button>
          <a href="#how-it-works" className="hero-link">
            Learn more about agents
          </a>
        </div>
      </div>
    </section>
  );
}
