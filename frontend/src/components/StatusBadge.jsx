import React from "react";

const STATUS_CLASS_MAP = {
  Pending: "status-pending",
  "In Progress": "status-in-progress",
  Resolved: "status-resolved",
};

function StatusBadge({ status }) {
  const badgeClass = STATUS_CLASS_MAP[status] || "status-default";
  return <span className={`status-badge ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;
