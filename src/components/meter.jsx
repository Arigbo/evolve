export default function Meter({ value, max }) {
  return (
    <div className="meter">
      <progress value={value} max={max} aria-label="Lessons completed" />
      <span>
        {value} of {max} lessons completed
      </span>
    </div>
  );
}
