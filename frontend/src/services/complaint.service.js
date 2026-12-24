const normalizeApiBase = (url) => {
  const cleaned = (url || "/api").trim().replace(/\/+$/, "");
  if (cleaned === "/api" || cleaned.endsWith("/api")) {
    return cleaned;
  }
  return `${cleaned}/api`;
};

const API_BASE_URL = normalizeApiBase(import.meta.env.VITE_API_BASE_URL);

const parseResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const details =
      payload?.errors && payload.errors.length > 0
        ? payload.errors.join(". ")
        : payload?.message || `Request failed with status ${response.status}`;
    throw new Error(details);
  }

  return payload;
};

export const COMPLAINT_CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

export const COMPLAINT_STATUSES = ["Pending", "In Progress", "Resolved"];

export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(complaintData),
  });
  return parseResponse(response);
};

export const getComplaints = async ({
  rollNumber = "",
  category = "",
  status = "",
} = {}) => {
  const params = new URLSearchParams();
  if (rollNumber.trim()) params.append("rollNumber", rollNumber.trim());
  if (category && category !== "All") params.append("category", category);
  if (status && status !== "All") params.append("status", status);

  const queryString = params.toString();
  const url = `${API_BASE_URL}/complaints${
    queryString ? `?${queryString}` : ""
  }`;

  const response = await fetch(url);
  return parseResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`);
  return parseResponse(response);
};

export const updateComplaint = async (id, updates) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });
  return parseResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: "DELETE",
  });
  return parseResponse(response);
};
