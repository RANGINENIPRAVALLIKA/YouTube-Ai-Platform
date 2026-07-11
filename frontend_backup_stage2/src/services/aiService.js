import { apiClient } from "./apiClient.js";

const AI_ENDPOINTS = {
  SUMMARIES: "/api/summaries",
  SUMMARY_GENERATE: "/api/summaries/generate",
  CHAT_SESSIONS: "/api/chat/sessions",
  TRANSLATIONS: "/api/translations",
  TRANSLATION_GENERATE: "/api/translations/generate",
};

export async function fetchSummaries({ transcriptId }) {
  const response = await apiClient.get(`${AI_ENDPOINTS.SUMMARIES}/${transcriptId}`, {
    params: { page: 0, size: 20, sort: "createdAt,desc" },
  });

  return response.data;
}

export async function generateSummary({ transcriptId, summaryType }) {
  const response = await apiClient.post(AI_ENDPOINTS.SUMMARY_GENERATE, {
    transcriptId,
    summaryType,
  });

  return response.data;
}

export async function createChatSession({ transcriptId, title }) {
  const response = await apiClient.post(AI_ENDPOINTS.CHAT_SESSIONS, {
    transcriptId,
    title,
  });

  return response.data;
}

export async function fetchChatSessions({ query = "", page = 0, size = 20 } = {}) {
  const response = await apiClient.get(AI_ENDPOINTS.CHAT_SESSIONS, {
    params: { q: query || undefined, page, size, sort: "updatedAt,desc" },
  });

  return response.data;
}

export async function fetchChatMessages({ sessionId }) {
  const response = await apiClient.get(
    `${AI_ENDPOINTS.CHAT_SESSIONS}/${sessionId}/messages`,
    { params: { page: 0, size: 50, sort: "createdAt,asc" } },
  );

  return response.data;
}

export async function sendChatMessage({ sessionId, message }) {
  const response = await apiClient.post(
    `${AI_ENDPOINTS.CHAT_SESSIONS}/${sessionId}/messages`,
    { message },
  );

  return response.data;
}

export async function fetchTranslations({ transcriptId }) {
  const response = await apiClient.get(`${AI_ENDPOINTS.TRANSLATIONS}/${transcriptId}`, {
    params: { page: 0, size: 20, sort: "createdAt,desc" },
  });

  return response.data;
}

export async function generateTranslation({ transcriptId, targetLanguage }) {
  const response = await apiClient.post(AI_ENDPOINTS.TRANSLATION_GENERATE, {
    transcriptId,
    targetLanguage,
  });

  return response.data;
}
