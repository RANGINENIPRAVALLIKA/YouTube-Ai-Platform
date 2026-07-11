import { useState } from "react";
import { LanguageSelector } from "../../components/settings/LanguageSelector.jsx";
import { NotificationSettings } from "../../components/settings/NotificationSettings.jsx";
import { SettingsSection } from "../../components/settings/SettingsSection.jsx";
import { ThemeSelector } from "../../components/settings/ThemeSelector.jsx";
import { useToast } from "../../hooks/useToast.js";
import { getStoredSettings, saveStoredSettings } from "../../services/settingsService.js";

export function SettingsPage() {
  const { notify } = useToast();
  const [settings, setSettings] = useState(() => getStoredSettings());

  function saveSettings(nextSettings) {
    setSettings(saveStoredSettings(nextSettings));
    notify("Settings saved.");
  }

  return (
    <div className="animate-fade-in-up space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gradient">Preferences</p>
        <h1 className="mt-2 font-display text-3xl italic text-foreground">Settings</h1>
      </header>
      <SettingsSection title="Theme" description="Choose light, dark, or follow your system setting.">
        <ThemeSelector />
      </SettingsSection>
      <SettingsSection title="Language" description="Frontend preference stored locally until the backend exposes account preferences.">
        <LanguageSelector value={settings.language} onChange={(language) => saveSettings({ ...settings, language })} />
      </SettingsSection>
      <SettingsSection title="Notifications" description="Preferences are stored locally because the backend does not expose notification settings.">
        <NotificationSettings settings={settings} onChange={saveSettings} />
      </SettingsSection>
      <SettingsSection title="About" description="YouTube AI Learning Platform frontend connected to the completed Spring Boot backend.">
        <p className="text-sm text-foreground/60">No backend settings are changed from this page.</p>
      </SettingsSection>
    </div>
  );
}
