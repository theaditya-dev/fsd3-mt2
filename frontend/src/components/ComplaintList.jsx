import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function ComplaintList({ complaints, onDelete, deletingId }) {
  if (!complaints.length) {
    return (
      <div className="card empty-state">
        <h3>No complaints found</h3>
        <p>
          Try adjusting your search or filter criteria, or submit a new campus
          facility complaint.
        </p>
        <Link to="/submit" className="btn btn-primary">
          Submit Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="card table-wrapper">
      <table className="complaints-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No.</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Submitted</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>
                <div className="cell-primary">{complaint.studentName}</div>
                <div className="cell-secondary">{complaint.email}</div>
              </td>
              <td className="mono">{complaint.rollNumber}</td>
              <td>
                <span className="category-chip">{complaint.category}</span>
              </td>
              <td>{complaint.location}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              <td>{formatDate(complaint.createdAt)}</td>
              <td>
                <div className="table-actions">
                  <Link
                    to={`/complaints/${complaint._id}`}
                    className="btn btn-sm btn-outline"
                  >
                    Details
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    disabled={deletingId === complaint._id}
                    onClick={() => onDelete(complaint._id, complaint.studentName)}
                  >
                    {deletingId === complaint._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
