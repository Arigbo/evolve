/** Renders the small markdown subset used in topic text: **bold**, `code`, blank-line paragraphs. */
export default function RichText({ text }) {
  return text
    .trim()
    .split(/\n{2,}/)
    .map((para, i) => (
      <p key={i}>
        {para.split(/(\*\*.+?\*\*|`[^`]+`)/g).map((part, j) => {
          if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
            return <strong key={j}>{part.slice(2, -2)}</strong>;
          if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
            return <code key={j}>{part.slice(1, -1)}</code>;
          return part;
        })}
      </p>
    ));
}
