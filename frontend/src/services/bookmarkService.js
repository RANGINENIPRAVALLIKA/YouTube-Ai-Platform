import { apiClient } from "./apiClient.js";

const BOOKMARKS_ENDPOINT = "/api/bookmarks";

export async function fetchBookmarks({ query = "", page = 0, size = 20 } = {}) {
  const response = await apiClient.get(BOOKMARKS_ENDPOINT, {
    params: { q: query || undefined, page, size, sort: "createdAt,desc" },
  });
  return response.data;
}

export async function createBookmark(payload) {
  const response = await apiClient.post(BOOKMARKS_ENDPOINT, payload);
  return response.data;
}

export async function deleteBookmark(id) {
  await apiClient.delete(`${BOOKMARKS_ENDPOINT}/${id}`);
}
