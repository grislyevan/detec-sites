const steps = [
  {
    num: '01',
    title: 'DEFINE SAFE CAPABILITIES',
    text: 'Set what agents are allowed to do—by tool, data source, and action type. No more guessing where the line is.',
  },
  {
    num: '02',
    title: 'DETECT IN REAL TIME',
    text: 'Every agent action is evaluated against your policies. Violations and near-misses are flagged as they happen.',
  },
  {
    num: '03',
    title: 'REVIEW WITH CONTEXT',
    text: 'See exactly what the agent did, why it was flagged, and what evidence supports the detection.',
  },
  {
    num: '04',
    title: 'GOVERN PROPORTIONALLY',
    text: 'Apply the right level of control—from alerts to blocks—based on risk and context.',
  },
];

export function HowItWorks() {
  return (
    <section className="how-it-works section-dark" id="how-it-works" aria-labelledby="how-it-works-title">
      <div className="section-inner">
        <h2 id="how-it-works-title" className="section-title">
          How Detec works
        </h2>
        <p className="section-desc">
          Four steps to visibility and control over every agent in your stack.
        </p>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <article key={i} className="step-card">
              <span className="step-num" aria-hidden>{step.num}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-text">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
