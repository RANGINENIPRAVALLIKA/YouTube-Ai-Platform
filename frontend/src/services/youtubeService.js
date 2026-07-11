import { apiClient } from "./apiClient.js";

const VIDEO_ENDPOINTS = {
  VIDEOS: "/api/videos",
};

export async function importVideo({ youtubeUrl }) {
  const response = await apiClient.post(VIDEO_ENDPOINTS.VIDEOS, {
    youtubeUrl: youtubeUrl.trim(),
  });

  return response.data;
}

export async function fetchVideos({ page = 0, size = 12 } = {}) {
  const response = await apiClient.get(VIDEO_ENDPOINTS.VIDEOS, {
    params: { page, size, sort: "createdAt,desc" },
  });

  return response.data;
}

export async function fetchVideoDetails(videoId) {
  const response = await apiClient.get(`${VIDEO_ENDPOINTS.VIDEOS}/${videoId}`);

  return response.data;
}

export async function searchVideos({ query = "", page = 0, size = 12 } = {}) {
  const response = await apiClient.get(`${VIDEO_ENDPOINTS.VIDEOS}/search`, {
    params: { q: query || undefined, page, size, sort: "createdAt,desc" },
  });

  return response.data;
}
