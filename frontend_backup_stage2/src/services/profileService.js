import { apiClient } from "./apiClient.js";

export async function fetchUserProfile(userId) {
  const response = await apiClient.get(`/api/v1/users/${userId}`);
  return response.data;
}
