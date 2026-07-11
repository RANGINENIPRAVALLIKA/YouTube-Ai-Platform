export function AnswerOption({ option, checked, onSelect, disabled, result }) {
  const stateClass = result?.correct
    ? "border-success bg-success/10"
    : result && checked
      ? "border-error bg-error/10"
      : checked
        ? "border-primary/50 bg-primary/5"
        : "border-border bg-background/40 hover:bg-foreground/[0.04]";

  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-all duration-300 ${stateClass}`}>
      <input
        type="radio"
        checked={checked}
        disabled={disabled}
        onChange={onSelect}
        className="mt-1 accent-primary"
      />
      <span className="leading-6">{option.optionText}</span>
    </label>
  );
}
