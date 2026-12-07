function Display({ expression, currentValue, error }) {
  return (
    <div className="screen" aria-live="polite">
      <div className="expr">{expression}</div>

      <div className={`value ${error ? "err" : ""}`}>
        {error || currentValue}
      </div>
    </div>
  );
}

export default Display;
