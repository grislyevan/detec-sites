import { DetecLogo } from './DetecLogo';

const cards = [
  {
    title: 'Confidentiality',
    text: 'Detect when agents access or exfiltrate sensitive data outside allowed boundaries.',
  },
  {
    title: 'Integrity',
    text: 'Ensure agents don\'t modify critical systems or data in unauthorized ways.',
  },
  {
    title: 'Availability',
    text: 'Monitor for agent behavior that could impact system stability or performance.',
  },
  {
    title: 'Accountability',
    text: 'Track who did what, when—with evidence that supports every detection.',
  },
];

export function CapabilityClasses() {
  return (
    <section className="capability-classes" id="capabilities" aria-labelledby="capabilities-title">
      <div className="section-inner">
        <h2 id="capabilities-title" className="section-title">
          Four capability classes, 12 scanners
        </h2>
        <p className="section-desc">
          Detec evaluates agent actions across four capability classes, with 12 specialized scanners that map to real risks in your environment.
        </p>
        <div className="card-grid-4">
          {cards.map((card, i) => (
            <article key={i} className="feature-card">
              <div className="card-icon">
                <DetecLogo size={32} />
              </div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-text">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
