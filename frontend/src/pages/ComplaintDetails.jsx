import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  COMPLAINT_STATUSES,
} from "../services/complaint.service";

const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchComplaint = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getComplaintById(id);
      setComplaint(response.data);
    } catch (err) {
      setError(err.message || "Failed to load complaint details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchComplaint();
  }, [fetchComplaint]);

  const handleStatusUpdate = async (newStatus) => {
    if (!complaint || complaint.status === newStatus) return;
    setUpdatingStatus(newStatus);
    setError("");
    setSuccessMessage("");

    try {
      const response = await updateComplaint(id, { status: newStatus });
      setComplaint(response.data);
      setSuccessMessage(`Status updated to "${newStatus}".`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus("");
    }
  };

  const handleDelete = async () => {
    if (!complaint) return;
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete this complaint by ${complaint.studentName}?`
    );
    if (!confirmed) return;

    setIsDeleting(true);
    setError("");
    try {
      await deleteComplaint(id);
      navigate("/complaints", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
      setIsDeleting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Complaint Details</h1>
          <p className="page-subtitle">
            Review complete complaint information and update resolution status.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          ← Back to Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading complaint details...</div>
      ) : !complaint ? (
        <div className="card empty-state">
          <h3>Complaint not found</h3>
          <p>The requested complaint record does not exist or was deleted.</p>
          <Link to="/complaints" className="btn btn-primary">
            Return to All Complaints
          </Link>
        </div>
      ) : (
        <div className="details-layout">
          <div className="card details-card">
            <div className="details-top">
              <div>
                <span className="category-chip">{complaint.category}</span>
                <h2 className="details-title">{complaint.location}</h2>
                <p className="mono details-id">ID: {complaint._id}</p>
              </div>
              <StatusBadge status={complaint.status} />
            </div>

            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Student Name</span>
                <span className="detail-value">{complaint.studentName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Roll Number</span>
                <span className="detail-value mono">
                  {complaint.rollNumber}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email Address</span>
                <span className="detail-value">{complaint.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Category</span>
                <span className="detail-value">{complaint.category}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Submitted On</span>
                <span className="detail-value">
                  {formatDateTime(complaint.createdAt)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Last Updated</span>
                <span className="detail-value">
                  {formatDateTime(complaint.updatedAt)}
                </span>
              </div>
            </div>

            <div className="detail-description">
              <span className="detail-label">Description</span>
              <p>{complaint.description}</p>
            </div>
          </div>

          <aside className="card status-panel">
            <h3>Update Status</h3>
            <p className="panel-subtitle">
              Current status: <StatusBadge status={complaint.status} />
            </p>

            <div className="status-buttons">
              {COMPLAINT_STATUSES.map((statusOption) => {
                const isCurrent = complaint.status === statusOption;
                const isBusy = updatingStatus === statusOption;
                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={`btn status-btn ${
                      isCurrent ? "btn-primary" : "btn-outline"
                    }`}
                    disabled={isCurrent || Boolean(updatingStatus) || isDeleting}
                    onClick={() => handleStatusUpdate(statusOption)}
                  >
                    {isBusy
                      ? "Updating..."
                      : isCurrent
                      ? `${statusOption} (Current)`
                      : `Mark as ${statusOption}`}
                  </button>
                );
              })}
            </div>

            <hr className="panel-divider" />

            <button
              type="button"
              className="btn btn-danger btn-full"
              disabled={isDeleting || Boolean(updatingStatus)}
              onClick={handleDelete}
            >
              {isDeleting ? "Deleting..." : "Delete Complaint"}
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ComplaintDetails;
