// Small drawn pack shapes instead of emoji. One colour per product, used everywhere.
export default function ProductMark({ product, className = 'mark' }) {
  const c = product.color;
  const ink = 'var(--ink)';
  const shapes = {
    pump: (
      <>
        <rect x="18" y="2" width="16" height="4" fill={ink} />
        <rect x="24" y="6" width="4" height="8" fill={ink} />
        <rect x="16" y="14" width="12" height="6" fill={ink} />
        <rect x="8" y="20" width="28" height="34" rx="5" fill={c} />
        <rect x="13" y="30" width="18" height="12" fill="#fff" opacity="0.9" />
      </>
    ),
    tube: (
      <>
        <rect x="16" y="2" width="12" height="8" fill={ink} />
        <path d="M10 10h24l-3 44H13z" fill={c} />
        <rect x="14" y="22" width="16" height="12" fill="#fff" opacity="0.9" />
      </>
    ),
    rollon: (
      <>
        <rect x="13" y="2" width="18" height="16" rx="8" fill={ink} />
        <rect x="11" y="18" width="22" height="36" rx="4" fill={c} />
        <rect x="15" y="28" width="14" height="12" fill="#fff" opacity="0.9" />
      </>
    ),
    bottle: (
      <>
        <rect x="15" y="2" width="14" height="8" fill={ink} />
        <path d="M15 10h14l6 8v36H9V18z" fill={c} />
        <rect x="13" y="28" width="18" height="14" fill="#fff" opacity="0.9" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 44 56" className={className} aria-hidden="true">
      {shapes[product.kind]}
    </svg>
  );
}
