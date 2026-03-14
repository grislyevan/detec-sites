import { WaitlistForm } from './WaitlistForm';

export function Waitlist() {
  return (
    <section className="waitlist section-dark" id="waitlist" aria-labelledby="waitlist-title">
      <div className="section-inner waitlist-inner">
        <h2 id="waitlist-title" className="section-title">
          Be first in the door
        </h2>
        <p className="section-desc">
          Join the waitlist to get early access when we launch.
        </p>
        <WaitlistForm />
      </div>
    </section>
  );
}
