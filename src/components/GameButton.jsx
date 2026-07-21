// Shared button used across the title screen (New Game / Continue / How To
// Play). Pulled out of TitleScreen.jsx so the primary/secondary visual
// system lives in one place instead of being duplicated per-button.
export default function GameButton({
  variant = 'primary',
  icon,
  label,
  caption,
  onClick,
  disabled = false,
  className = '',
}) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${className}`}
    >
      <span className="btn-content">
        {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
        <span className="btn-label">{label}</span>
        {caption && <span className="btn-caption">{caption}</span>}
      </span>
    </button>
  );
}