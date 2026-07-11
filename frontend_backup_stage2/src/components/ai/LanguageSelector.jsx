const LANGUAGES = [
  "ENGLISH",
  "TELUGU",
  "HINDI",
  "TAMIL",
  "KANNADA",
  "MALAYALAM",
  "FRENCH",
  "GERMAN",
  "SPANISH",
];

export function LanguageSelector({ value, onChange }) {
  return (
    <label className="block text-sm font-medium text-foreground">
      Target language
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
      >
        {LANGUAGES.map((language) => (
          <option key={language} value={language}>
            {language.replaceAll("_", " ")}
          </option>
        ))}
      </select>
    </label>
  );
}
