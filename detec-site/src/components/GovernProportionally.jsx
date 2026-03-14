import { DetecLogo } from './DetecLogo';

const cards = [
  {
    title: 'AI Agent',
    text: 'Apply policies per agent type or instance—so high-risk agents get stricter controls.',
  },
  {
    title: 'Context',
    text: 'Adjust by environment, user, or data sensitivity. Same agent, different rules when it matters.',
  },
  {
    title: 'Action',
    text: 'Choose the right response: log, alert, require approval, or block—based on severity.',
  },
  {
    title: 'Feedback',
    text: 'Use detection outcomes to refine policies and reduce false positives over time.',
  },
];

export function GovernProportionally() {
  return (
    <section className="govern-proportionally" id="govern" aria-labelledby="govern-title">
      <div className="section-inner">
        <h2 id="govern-title" className="section-title">
          Govern proportionally
        </h2>
        <p className="section-desc">
          Not every agent or action needs the same level of control. Detec lets you govern proportionally—so you protect what matters without slowing down the rest.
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
