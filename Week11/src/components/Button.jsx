function Button({ label, onClick, className = "", ariaLabel }) {
  return (
    <button
      className={className}
      onClick={() => onClick(label)}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  );
}

export default Button;
