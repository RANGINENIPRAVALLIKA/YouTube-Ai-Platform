import { apiClient } from "./apiClient.js";

const NOTES_ENDPOINT = "/api/notes";

export async function fetchNotes({ query = "", page = 0, size = 20 } = {}) {
  const response = await apiClient.get(NOTES_ENDPOINT, {
    params: { q: query || undefined, page, size, sort: "updatedAt,desc" },
  });
  return response.data;
}

export async function createNote(payload) {
  const response = await apiClient.post(NOTES_ENDPOINT, payload);
  return response.data;
}

export async function updateNote({ id, payload }) {
  const response = await apiClient.put(`${NOTES_ENDPOINT}/${id}`, payload);
  return response.data;
}

export async function deleteNote(id) {
  await apiClient.delete(`${NOTES_ENDPOINT}/${id}`);
}
