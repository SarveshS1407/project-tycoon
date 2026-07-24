export default function GameButton({
  variant = 'primary',
  icon,
  label,
  children,
  caption,
  onClick,
  disabled = false,
  className = '',
}) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  const buttonText = label || children;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type="button"
      className={`${base} ${className}`}
    >
      <span className="btn-content flex items-center justify-center gap-2">
        {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
        {buttonText && <span className="btn-label uppercase font-mono tracking-wider text-xs md:text-sm font-bold">{buttonText}</span>}
        {caption && <span className="btn-caption text-xs font-normal opacity-70">{caption}</span>}
      </span>
    </button>
  );
}