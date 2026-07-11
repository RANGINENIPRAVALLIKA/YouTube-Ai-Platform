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
        className="input-field"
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
