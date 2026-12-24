import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getDashboardStats();
      setStats({
        total: response.data?.total ?? 0,
        pending: response.data?.pending ?? 0,
        inProgress: response.data?.inProgress ?? 0,
        resolved: response.data?.resolved ?? 0,
      });
    } catch (err) {
      setError(err.message || "Unable to fetch dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const percent = (count) =>
    stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Live overview of campus facility complaints and resolution progress.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchStats}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh Stats"}
          </button>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="card stat-card stat-total">
              <span className="stat-label">Total Complaints</span>
              <strong className="stat-value">{stats.total}</strong>
              <span className="stat-meta">All submitted records</span>
            </div>

            <div className="card stat-card stat-pending">
              <span className="stat-label">Pending</span>
              <strong className="stat-value">{stats.pending}</strong>
              <span className="stat-meta">
                {percent(stats.pending)}% awaiting action
              </span>
            </div>

            <div className="card stat-card stat-progress">
              <span className="stat-label">In Progress</span>
              <strong className="stat-value">{stats.inProgress}</strong>
              <span className="stat-meta">
                {percent(stats.inProgress)}% being addressed
              </span>
            </div>

            <div className="card stat-card stat-resolved">
              <span className="stat-label">Resolved</span>
              <strong className="stat-value">{stats.resolved}</strong>
              <span className="stat-meta">
                {percent(stats.resolved)}% completed
              </span>
            </div>
          </div>

          <div className="card progress-card">
            <h2>Resolution Breakdown</h2>
            <div className="progress-bar" aria-label="Complaint status distribution">
              <div
                className="progress-segment seg-pending"
                style={{ width: `${percent(stats.pending)}%` }}
                title={`Pending: ${stats.pending}`}
              />
              <div
                className="progress-segment seg-progress"
                style={{ width: `${percent(stats.inProgress)}%` }}
                title={`In Progress: ${stats.inProgress}`}
              />
              <div
                className="progress-segment seg-resolved"
                style={{ width: `${percent(stats.resolved)}%` }}
                title={`Resolved: ${stats.resolved}`}
              />
            </div>
            <div className="legend-row">
              <span>
                <i className="dot seg-pending" /> Pending ({stats.pending})
              </span>
              <span>
                <i className="dot seg-progress" /> In Progress (
                {stats.inProgress})
              </span>
              <span>
                <i className="dot seg-resolved" /> Resolved ({stats.resolved})
              </span>
            </div>
          </div>

          <div className="quick-links-grid">
            <Link to="/submit" className="card quick-link-card">
              <h3>Submit a New Complaint</h3>
              <p>
                Report classroom, laboratory, library, washroom, electricity,
                internet, or other facility issues.
              </p>
              <span className="quick-link-cta">Open form →</span>
            </Link>

            <Link to="/complaints" className="card quick-link-card">
              <h3>Manage All Complaints</h3>
              <p>
                Search by roll number, filter by category or status, view
                details, update status, or delete records.
              </p>
              <span className="quick-link-cta">View complaints →</span>
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
