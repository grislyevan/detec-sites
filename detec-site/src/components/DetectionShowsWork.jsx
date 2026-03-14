const metrics = [
  { label: 'Effectiveness', value: 94 },
  { label: 'Compliance', value: 98 },
  { label: 'Timeliness', value: 89 },
];

export function DetectionShowsWork() {
  return (
    <section className="detection-shows section-light" aria-labelledby="detection-title">
      <div className="section-inner detection-inner">
        <div className="detection-content">
          <h2 id="detection-title" className="detection-headline">
            Every detection shows its work
          </h2>
          <p className="detection-text">
            No black boxes. Each detection includes the evidence: what the agent did, which policy applied, and why it was flagged. So you can verify, dispute, or tune with confidence.
          </p>
          <p className="detection-text">
            Detec scores every detection on effectiveness, compliance, and timeliness—so you know which scanners to trust and where to improve.
          </p>
        </div>
        <div className="detection-widget">
          <div className="widget-title">Data Gov</div>
          <div className="widget-score">3.87</div>
          <ul className="widget-metrics">
            {metrics.map((m, i) => (
              <li key={i}>
                <span className="metric-label">{m.label}</span>
                <span className="metric-value">{m.value}%</span>
                <div className="metric-bar-wrap">
                  <div className="metric-bar" style={{ width: `${m.value}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
