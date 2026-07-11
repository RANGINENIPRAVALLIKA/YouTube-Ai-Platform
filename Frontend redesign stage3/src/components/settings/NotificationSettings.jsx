export function NotificationSettings({ settings, onChange }) {
  const options = [
    ["emailNotifications", "Email notifications"],
    ["productUpdates", "Product updates"],
    ["compactMode", "Compact interface"],
  ];

  return (
    <div className="space-y-3">
      {options.map(([key, label]) => (
        <label key={key} className="flex items-center justify-between rounded-xl bg-background/50 p-3 text-sm transition-colors hover:bg-background/80">
          <span>{label}</span>
          <input
            type="checkbox"
            checked={Boolean(settings[key])}
            onChange={(event) => onChange({ ...settings, [key]: event.target.checked })}
            className="accent-primary"
          />
        </label>
      ))}
    </div>
  );
}
