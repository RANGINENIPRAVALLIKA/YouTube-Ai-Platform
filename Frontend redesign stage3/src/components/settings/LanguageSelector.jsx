const LANGUAGES = ["English", "Telugu", "Hindi", "Tamil", "Kannada", "Malayalam", "French", "German", "Spanish"];

export function LanguageSelector({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="input-field mt-0"
    >
      {LANGUAGES.map((language) => (
        <option key={language} value={language}>{language}</option>
      ))}
    </select>
  );
}
