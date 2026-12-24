import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import {
  getComplaints,
  deleteComplaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
} from "../services/complaint.service";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchRollNumber, setSearchRollNumber] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getComplaints({
        rollNumber: searchRollNumber,
        category: categoryFilter,
        status: statusFilter,
      });
      setComplaints(response.data || []);
    } catch (err) {
      setError(err.message || "Failed to load complaints.");
    } finally {
      setLoading(false);
    }
  }, [searchRollNumber, categoryFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchComplaints]);

  const handleDelete = async (id, studentName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the complaint submitted by ${studentName}?`
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    setSuccessMessage("");

    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setSuccessMessage("Complaint deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
    } finally {
      setDeletingId("");
    }
  };

  const handleClearFilters = () => {
    setSearchRollNumber("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setSuccessMessage("");
  };

  const hasActiveFilters =
    searchRollNumber.trim() !== "" ||
    categoryFilter !== "All" ||
    statusFilter !== "All";

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage
            submitted complaints.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + Submit Complaint
        </Link>
      </div>

      <div className="card filters-bar">
        <div className="filter-group filter-search">
          <label htmlFor="rollSearch">Search by Roll Number</label>
          <input
            id="rollSearch"
            type="text"
            value={searchRollNumber}
            onChange={(e) => setSearchRollNumber(e.target.value)}
            placeholder="Enter roll number..."
          />
        </div>

        <div className="filter-group">
          <label htmlFor="categoryFilter">Category</label>
          <select
            id="categoryFilter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="statusFilter">Status</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {COMPLAINT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearFilters}
            disabled={!hasActiveFilters}
          >
            Clear Filters
          </button>
        </div>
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

      <div className="results-meta">
        <span>
          Showing <strong>{complaints.length}</strong>{" "}
          {complaints.length === 1 ? "complaint" : "complaints"}
        </span>
      </div>

      {loading ? (
        <div className="card loading-state">Loading complaints...</div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default Complaints;
