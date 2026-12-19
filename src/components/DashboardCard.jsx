import React from 'react';

export default function DashboardCard({ icon: Icon, label, value, subtext }) {
  return (
    <article className="dashboard-stat-card">
      <div className="stat-card-top">
        <span className="stat-card-label">{label}</span>
        <div className="stat-icon-box">{Icon && <Icon size={18} />}</div>
      </div>
      <div className="stat-card-value">{value}</div>
      {subtext && (
        <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{subtext}</div>
      )}
    </article>
  );
}
