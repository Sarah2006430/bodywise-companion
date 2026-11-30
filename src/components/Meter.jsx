// Four-segment step meter (flat segments, no gradient).
export default function Meter({ step, total = 4 }) {
  return (
    <div className="meter" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < step ? 'on' : ''} />
      ))}
    </div>
  );
}
