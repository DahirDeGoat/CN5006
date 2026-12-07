import Button from "./Button";

function ButtonGrid({
  onDigit,
  onOperator,
  onClear,
  onEquals,
  onDecimal,
  activeOperator,
  fresh,
}) {
  const operators = [
    { label: "÷", value: "/" },
    { label: "×", value: "*" },
    { label: "−", value: "-" },
    { label: "+", value: "+" },
  ];

  const operatorButton = (item) => (
    <Button
      key={item.value}
      label={item.label}
      className={`op ${activeOperator === item.value && fresh ? "active" : ""}`}
      onClick={() => onOperator(item.value)}
      ariaLabel={
        item.value === "/"
          ? "Divide"
          : item.value === "*"
            ? "Multiply"
            : item.value === "-"
              ? "Subtract"
              : "Add"
      }
    />
  );

  return (
    <div className="grid">
      <Button
        label="C"
        className="clr wide3"
        onClick={onClear}
        ariaLabel="Clear"
      />

      {operatorButton(operators[0])}

      {["7", "8", "9"].map((d) => (
        <Button key={d} label={d} onClick={onDigit} />
      ))}

      {operatorButton(operators[1])}

      {["4", "5", "6"].map((d) => (
        <Button key={d} label={d} onClick={onDigit} />
      ))}

      {operatorButton(operators[2])}

      {["1", "2", "3"].map((d) => (
        <Button key={d} label={d} onClick={onDigit} />
      ))}

      {operatorButton(operators[3])}

      <Button label="0" className="wide2" onClick={onDigit} />

      <Button label="." onClick={onDecimal} ariaLabel="Decimal point" />

      <Button label="=" className="eq" onClick={onEquals} ariaLabel="Equals" />
    </div>
  );
}

export default ButtonGrid;
