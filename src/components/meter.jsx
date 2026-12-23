export default function Meter({ value, max, unit = "lessons" }) {
  return (
    <div className="meter">
      <progress value={value} max={max} aria-label={`${unit} completed`} />
      <span>
        {value} of {max} {unit} completed
      </span>
    </div>
  );
}
