const LANGUAGES = ["English", "Telugu", "Hindi", "Tamil", "Kannada", "Malayalam", "French", "German", "Spanish"];

export function LanguageSelector({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
    >
      {LANGUAGES.map((language) => (
        <option key={language} value={language}>{language}</option>
      ))}
    </select>
  );
}
