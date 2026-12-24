const normalizeApiBase = (url) => {
  const cleaned = (url || "/api").trim().replace(/\/+$/, "");
  if (cleaned === "/api" || cleaned.endsWith("/api")) {
    return cleaned;
  }
  return `${cleaned}/api`;
};

const API_BASE_URL = normalizeApiBase(import.meta.env.VITE_API_BASE_URL);

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new Error(
      payload?.message || `Failed to load dashboard (${response.status})`
    );
  }

  return payload;
};
