import { apiClient } from "./apiClient.js";

const TRANSCRIPT_ENDPOINT = "/api/transcripts";

export async function importTranscript({ videoId, language = "en" }) {
  try {
    const response = await apiClient.post(`${TRANSCRIPT_ENDPOINT}/import`, {
      videoId,
      language,
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 409) {
      return fetchTranscript(videoId);
    }
    throw error;
  }
}

export async function saveManualTranscript({ videoId, language = "en", transcript }) {
  const response = await apiClient.post(`${TRANSCRIPT_ENDPOINT}/manual`, {
    videoId,
    language,
    transcript,
  });
  return response.data;
}

export async function fetchTranscript(videoId) {
  const response = await apiClient.get(`${TRANSCRIPT_ENDPOINT}/${videoId}`);
  return response.data;
}

export async function updateTranscript({ videoId, payload }) {
  const response = await apiClient.put(`${TRANSCRIPT_ENDPOINT}/${videoId}`, payload);
  return response.data;
}

export async function deleteTranscript(videoId) {
  await apiClient.delete(`${TRANSCRIPT_ENDPOINT}/${videoId}`);
}
