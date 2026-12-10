// Renders lesson text. Supports **bold**, "• " bullet lines,
// "1. " numbered lines, and blank lines between paragraphs.
const inline = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

export default function RichText({ text }) {
  const blocks = [];
  let list = null;
  text.split('\n').forEach((line) => {
    const bullet = line.match(/^•\s+(.*)/);
    const numbered = line.match(/^(\d+)\.\s+(.*)/);
    if (bullet || numbered) {
      const type = bullet ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        list = { type, items: [] };
        blocks.push(list);
      }
      list.items.push(bullet ? bullet[1] : numbered[2]);
    } else {
      list = null;
      if (line.trim()) blocks.push({ type: 'p', text: line });
    }
  });

  return (
    <div className="rich">
      {blocks.map((b, i) => {
        if (b.type === 'p') return <p key={i}>{inline(b.text)}</p>;
        const Tag = b.type;
        return (
          <Tag key={i}>
            {b.items.map((it, j) => (
              <li key={j}>{inline(it)}</li>
            ))}
          </Tag>
        );
      })}
    </div>
  );
}
