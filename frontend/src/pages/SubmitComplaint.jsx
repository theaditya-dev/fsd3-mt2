import React, { useState } from "react";
import { Link } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError("");
    setCreatedComplaint(null);

    try {
      const response = await createComplaint(formData);
      setCreatedComplaint(response.data);
      return true;
    } catch (err) {
      setError(err.message || "Failed to submit complaint.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Submit Complaint</h1>
          <p className="page-subtitle">
            Report a campus facility issue. Every new complaint starts with
            status <strong>Pending</strong>.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          View All Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {createdComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Recorded for{" "}
            {createdComplaint.studentName} ({createdComplaint.rollNumber}) with
            status <strong>{createdComplaint.status}</strong>.
          </div>
          <div className="alert-actions">
            <Link
              to={`/complaints/${createdComplaint._id}`}
              className="btn btn-sm btn-outline"
            >
              View Details
            </Link>
            <Link to="/complaints" className="btn btn-sm btn-secondary">
              All Complaints
            </Link>
          </div>
        </div>
      )}

      <ComplaintForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </section>
  );
}

export default SubmitComplaint;
