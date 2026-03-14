const tabs = ['Overview', 'Policies', 'Activity', 'Reports', 'Settings'];
const rows = [
  { status: 'Violations', label: 'Data access outside policy', time: '2m ago', color: 'red' },
  { status: 'Approved', label: 'API call within scope', time: '5m ago', color: 'green' },
  { status: 'Review', label: 'Unusual file access pattern', time: '12m ago', color: 'orange' },
];

export function MockDashboard() {
  return (
    <section className="mock-dashboard" aria-labelledby="dashboard-title">
      <div className="section-inner">
        <div className="dashboard-frame">
          <div className="dashboard-tabs">
            {tabs.map((tab, i) => (
              <span
                key={tab}
                className={`dashboard-tab ${i === 0 ? 'active' : ''}`}
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="dashboard-search">
            <span className="search-placeholder">Search detections...</span>
          </div>
          <div className="dashboard-table">
            {rows.map((row, i) => (
              <div key={i} className="dashboard-row">
                <span className={`status-dot status-${row.color}`} />
                <span className="row-status">{row.status}</span>
                <span className="row-label">{row.label}</span>
                <span className="row-time">{row.time}</span>
                <button type="button" className="row-action">Action</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
