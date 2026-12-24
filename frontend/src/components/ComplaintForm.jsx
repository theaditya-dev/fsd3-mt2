import React, { useState } from "react";
import { COMPLAINT_CATEGORIES } from "../services/complaint.service";

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: "",
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (validationError) setValidationError("");
  };

  const validate = () => {
    if (formData.studentName.trim().length < 2) {
      return "Student name must be at least 2 characters.";
    }
    if (!formData.rollNumber.trim()) {
      return "Roll number is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!COMPLAINT_CATEGORIES.includes(formData.category)) {
      return "Please select a valid complaint category.";
    }
    if (!formData.location.trim()) {
      return "Location is required.";
    }
    if (formData.description.trim().length < 5) {
      return "Description must be at least 5 characters.";
    }
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errorMessage = validate();
    if (errorMessage) {
      setValidationError(errorMessage);
      return;
    }

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <form className="card complaint-form" onSubmit={handleSubmit} noValidate>
      {validationError && (
        <div className="alert alert-error" role="alert">
          {validationError}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">
            Student Name <span className="required">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g., Rahul Sharma"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">
            Roll Number <span className="required">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g., 2500320100084"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g., student@college.edu"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="location">
          Location <span className="required">*</span>
        </label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g., Academic Block B, Room 204"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the campus facility issue clearly..."
          required
        />
      </div>

      <div className="form-footer-note">
        Initial status will be automatically set to <strong>Pending</strong>.
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Complaint"}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={isSubmitting}
          onClick={() => {
            setFormData(INITIAL_FORM);
            setValidationError("");
          }}
        >
          Reset Form
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
