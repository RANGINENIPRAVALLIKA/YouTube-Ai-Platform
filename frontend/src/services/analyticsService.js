import { apiClient } from "./apiClient.js";

export async function fetchDashboardAnalytics() {
  const response = await apiClient.get("/api/dashboard");
  return response.data;
}

export async function updateLearningProgress({ videoId, watched, completed }) {
  const response = await apiClient.post("/api/dashboard/progress", {
    videoId,
    watched,
    completed,
  });
  return response.data;
}
