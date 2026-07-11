import { apiClient } from "./apiClient.js";

const QUIZ_ENDPOINT = "/api/quizzes";

export async function generateQuiz({ transcriptId, numberOfQuestions }) {
  const response = await apiClient.post(`${QUIZ_ENDPOINT}/generate`, {
    transcriptId,
    numberOfQuestions,
  });
  return response.data;
}

export async function fetchQuizzes({ transcriptId, query = "", page = 0, size = 10 } = {}) {
  const response = await apiClient.get(QUIZ_ENDPOINT, {
    params: { transcriptId: transcriptId || undefined, q: query || undefined, page, size, sort: "createdAt,desc" },
  });
  return response.data;
}

export async function fetchQuiz(id) {
  const response = await apiClient.get(`${QUIZ_ENDPOINT}/${id}`);
  return response.data;
}

export async function submitQuizAttempt({ quizId, answers }) {
  const response = await apiClient.post(`${QUIZ_ENDPOINT}/${quizId}/attempts`, { answers });
  return response.data;
}

export async function fetchQuizAttempts({ page = 0, size = 10 } = {}) {
  const response = await apiClient.get(`${QUIZ_ENDPOINT}/attempts`, {
    params: { page, size, sort: "createdAt,desc" },
  });
  return response.data;
}
