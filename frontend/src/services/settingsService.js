const SETTINGS_STORAGE_KEY = "youtube_ai_frontend_settings";

const DEFAULT_SETTINGS = {
  language: "English",
  emailNotifications: true,
  productUpdates: false,
  compactMode: false,
};

export function getStoredSettings() {
  const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
  if (!raw) {
    return DEFAULT_SETTINGS;
  }

  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings) {
  const nextSettings = { ...DEFAULT_SETTINGS, ...settings };
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));
  return nextSettings;
}
