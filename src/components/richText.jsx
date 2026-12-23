/** `code`, **bold** and *italic* within a line. */
export function Inline({ text }) {
  return text.split(/(`[^`]+`|\*\*.+?\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**")) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    return <em key={i}>{part.slice(1, -1)}</em>;
  });
}

/** Paragraphs, "## " headings, "* " and "1. " lists, and ``` code blocks. */
function blocks(text) {
  return text
    .trim()
    .split(/^(```[^\n]*\n[\s\S]*?\n```)$/m)
    .flatMap((part) => (part.startsWith("```") ? [part] : part.trim().split(/\n{2,}/)))
    .filter(Boolean)
    .map((block, i) => {
      if (block.startsWith("```"))
        return <pre key={i} tabIndex={0}><code>{block.split("\n").slice(1, -1).join("\n")}</code></pre>;
      if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
      if (/^\d+\. /.test(block))
        return (
          <ol key={i}>
            {block.split(/\n\d+\. /).map((item, j) => (
              <li key={j}><Inline text={item.replace(/^\d+\. /, "")} /></li>
            ))}
          </ol>
        );
      if (block.startsWith("* "))
        return (
          <ul key={i}>
            {block.split(/\n\* /).map((item, j) => (
              <li key={j}><Inline text={item.replace(/^\* /, "")} /></li>
            ))}
          </ul>
        );
      return <p key={i}><Inline text={block} /></p>;
    });
}

/** Renders the small markdown subset lessons use. The closing "## Try it" exercise gets its own box. */
export default function RichText({ text }) {
  const [lesson, exercise] = text.split(/^## Try it$/m);
  return (
    <>
      {blocks(lesson)}
      {exercise && (
        <section className="try">
          <h2>Try it</h2>
          {blocks(exercise)}
        </section>
      )}
    </>
  );
}
