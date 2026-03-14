import { DetecLogo } from './DetecLogo';

const cards = [
  {
    title: 'AI RISKS MANIFEST',
    text: 'Agents take actions across tools and data without a single place to see or control what they do.',
  },
  {
    title: 'VISIBILITY IS FRAGMENTED',
    text: 'Logs and dashboards are scattered. You can\'t get a clear picture of agent behavior or outcomes.',
  },
  {
    title: 'GOVERNANCE LAGS',
    text: 'Policies are manual and reactive. By the time you catch a problem, the agent has already acted.',
  },
];

export function ControlGap() {
  return (
    <section className="control-gap" id="control-gap" aria-labelledby="control-gap-title">
      <div className="section-inner">
        <h2 id="control-gap-title" className="section-title">
          The control gap no one's closed yet
        </h2>
        <p className="section-desc">
          AI agents are powerful—but without the right controls, they create risk. Detec closes the gap between what agents can do and what you allow.
        </p>
        <div className="card-grid-3">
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
