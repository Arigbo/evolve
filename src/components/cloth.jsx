// Each course has its own printed-cloth motif, drawn after adire and ankara
// patterns: a 40x40 tile, a ground colour and an ink colour.
const prints = {
  "computer-appreciation": ["#0b6fc2", "#fff", (
    <><rect x="6" y="6" width="28" height="28" rx="3" /><rect x="14" y="14" width="12" height="12" fill="currentColor" stroke="none" /></>
  )],
  frontend: ["#3b2fd6", "#ffc533", (
    <><path d="M14 8 2 20l12 12M26 8l12 12-12 12" /><circle cx="20" cy="20" r="4" fill="currentColor" stroke="none" /></>
  )],
  backend: ["#0c7a55", "#ffe08a", (
    <><path d="M0 10h40M0 30h40" /><circle cx="10" cy="20" r="5" fill="currentColor" stroke="none" /><circle cx="30" cy="20" r="5" /><path d="M20 0v10M20 30v10" /></>
  )],
  "ui-ux": ["#c4246b", "#ffd9e6", (
    <><circle cx="20" cy="20" r="17" /><circle cx="20" cy="20" r="10" /><circle cx="20" cy="20" r="4" fill="currentColor" stroke="none" /></>
  )],
  mobileapp: ["#f0a400", "#23196f", (
    <><rect x="4" y="3" width="13" height="24" rx="3" /><rect x="23" y="13" width="13" height="24" rx="3" fill="currentColor" stroke="none" /><path d="M23 6h13M4 34h13" /></>
  )],
  dataai: ["#d8392b", "#ffd166", (
    <><path d="M0 40 20 0l20 40M10 40l10-20 10 20" /><circle cx="20" cy="33" r="3" fill="currentColor" stroke="none" /></>
  )],
  clouddevops: ["#23196f", "#8fd3ff", (
    <><path d="M0 20a10 10 0 0 1 20 0 10 10 0 0 1 20 0M0 40a10 10 0 0 1 20 0 10 10 0 0 1 20 0M5 20a5 5 0 0 1 10 0M25 20a5 5 0 0 1 10 0M5 40a5 5 0 0 1 10 0M25 40a5 5 0 0 1 10 0" /></>
  )],
  cybersecurity: ["#17151f", "#ff8a5c", (
    <><path d="m20 2 18 18-18 18L2 20z" /><path d="m20 12 8 8-8 8-8-8z" fill="currentColor" stroke="none" /></>
  )],
  "ai-at-work": ["#ff7a45", "#2b1036", (
    <><path d="M20 3v14M20 23v14M3 20h14M23 20h14" /><path d="m8 8 6 6M26 26l6 6M32 8l-6 6M14 26l-6 6" /><circle cx="20" cy="20" r="3.5" fill="currentColor" stroke="none" /></>
  )],
  "ai-engineering": ["#5b1fa6", "#7df0c5", (
    <><path d="M8 8h24v24H8zM8 8l24 24M32 8 8 32" /><circle cx="8" cy="8" r="4.5" fill="currentColor" stroke="none" /><circle cx="32" cy="8" r="4.5" fill="currentColor" stroke="none" /><circle cx="8" cy="32" r="4.5" fill="currentColor" stroke="none" /><circle cx="32" cy="32" r="4.5" fill="currentColor" stroke="none" /></>
  )],
  "data-engineering": ["#0a5e6b", "#ffcf5c", (
    <><path d="M0 8h12l16 24h12M0 32h12L28 8h12" /><rect x="15" y="15" width="10" height="10" fill="currentColor" stroke="none" /></>
  )],
};

/** Decorative pattern fill for a course; the parent sets its size. */
export default function Cloth({ course, scale = 1, id }) {
  const [ground, ink, motif] = prints[course];
  const pid = `cloth-${id || course}`;
  return (
    <svg className="cloth" aria-hidden="true" style={{ background: ground, color: ink }}>
      <pattern id={pid} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
        <g fill="none" stroke="currentColor" strokeWidth="2.5">{motif}</g>
      </pattern>
      {/* One tile larger than its box, so it can drift without showing an edge. */}
      <rect x="-20%" y="-60" width="140%" height="calc(100% + 120px)" fill={`url(#${pid})`} style={{ "--tile": `${40 * scale}px` }} />
    </svg>
  );
}
