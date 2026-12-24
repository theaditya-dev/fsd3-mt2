const mongoose = require("mongoose");

const COMPLAINT_CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const COMPLAINT_STATUSES = ["Pending", "In Progress", "Resolved"];

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must be at least 2 characters"],
      maxlength: [100, "Student name cannot exceed 100 characters"],
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      maxlength: [30, "Roll number cannot exceed 30 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    category: {
      type: String,
      required: [true, "Complaint category is required"],
      enum: {
        values: COMPLAINT_CATEGORIES,
        message: `Category must be one of: ${COMPLAINT_CATEGORIES.join(", ")}`,
      },
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [150, "Location cannot exceed 150 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [5, "Description must be at least 5 characters"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: COMPLAINT_STATUSES,
        message: `Status must be one of: ${COMPLAINT_STATUSES.join(", ")}`,
      },
      default: "Pending",
    },
  },
  {
    timestamps: true,
    collection: "complaints",
  }
);

const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = {
  Complaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
};
