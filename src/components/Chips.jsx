// Single-choice chip group.
export default function Chips({ list, value, onPick, label }) {
  return (
    <div className="chips" role="radiogroup" aria-label={label}>
      {list.map(([v, l]) => (
        <button type="button" key={v} className="pick" role="radio" aria-checked={value === v} aria-pressed={value === v} onClick={() => onPick(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}
