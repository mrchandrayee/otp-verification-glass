// Reconstructed from the readable App.tsx panel in the supplied video.
// Original source panel shows a slot label, body, ok face, numeric input,
// and win/digit/scan layers. The complete original component was not shown.
type OtpSlotProps = {
  value: string;
  index: number;
  onChange: (value: string) => void;
};

export function OtpSlot({ value, index, onChange }: OtpSlotProps) {
  return (
    <label className="slot">
      <span className="slot__body" />
      {/* mint glass, shown while the box is edge-on */}
      <span className="slot__ok" />
      <input
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={1}
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
        aria-label={`Digit ${index + 1}`}
      />
      <span className="slot__win">
        <span className="slot__digit" />
        <span className="slot__scan" />
      </span>
    </label>
  );
}
