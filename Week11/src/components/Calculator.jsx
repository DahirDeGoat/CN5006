import { useState, useEffect } from "react";

import Display from "./Display";
import ButtonGrid from "./ButtonGrid";

import { OPS, SYMBOL, formatNumber } from "../utils/calculatorUtils";

function Calculator() {
  const [current, setCurrent] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [fresh, setFresh] = useState(false);
  const [expr, setExpr] = useState("");
  const [error, setError] = useState("");

  const compute = (a, operator, b) => {
    if (operator === "/" && b === 0) {
      return null;
    }

    return OPS[operator](a, b);
  };

  // Clear calculator
  const clear = () => {
    setCurrent("0");
    setPrev(null);
    setOp(null);
    setFresh(false);
    setExpr("");
    setError("");
  };

  // Handle number buttons
  const digit = (d) => {
    if (error) {
      clear();
    }

    setCurrent((c) =>
      fresh || error || c === "0" ? d : c.length >= 14 ? c : c + d,
    );

    setFresh(false);
  };

  // Handle decimal point
  const decimal = () => {
    if (error) clear();

    setCurrent((c) => (fresh || error ? "0." : c.includes(".") ? c : c + "."));

    setFresh(false);
  };

  // Handle mathematical operators
  const operator = (next) => {
    if (error) return;

    const cur = parseFloat(current);

    if (prev !== null && op && !fresh) {
      const result = compute(prev, op, cur);

      if (result === null) {
        setError("Cannot divide by zero");
        setPrev(null);
        setOp(null);
        setExpr("");
        return;
      }

      setPrev(result);
      setCurrent(formatNumber(result));
      setExpr(formatNumber(result) + " " + SYMBOL[next]);
    } else {
      setPrev(cur);
      setExpr(formatNumber(cur) + " " + SYMBOL[next]);
    }

    setOp(next);
    setFresh(true);
  };

  // Calculate final result
  const equals = () => {
    if (error || prev === null || !op) return;

    const cur = parseFloat(current);
    const result = compute(prev, op, cur);

    if (result === null) {
      setError("Cannot divide by zero");
      setPrev(null);
      setOp(null);
      setExpr("");
      return;
    }

    setExpr(
      formatNumber(prev) + " " + SYMBOL[op] + " " + formatNumber(cur) + " =",
    );

    setCurrent(formatNumber(result));
    setPrev(null);
    setOp(null);
    setFresh(true);
  };

  // Keyboard support
  useEffect(() => {
    const onKey = (e) => {
      if (e.key >= "0" && e.key <= "9") {
        digit(e.key);
      } else if (e.key === ".") {
        decimal();
      } else if (OPS[e.key]) {
        e.preventDefault();
        operator(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        equals();
      } else if (e.key === "Backspace") {
        setCurrent((c) => (fresh || c.length <= 1 ? "0" : c.slice(0, -1)));
      } else if (e.key === "Escape") {
        clear();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  });

  return (
    <div className="calc">
      <Display expression={expr} currentValue={current} error={error} />

      <ButtonGrid
        onDigit={digit}
        onOperator={operator}
        onClear={clear}
        onEquals={equals}
        onDecimal={decimal}
        activeOperator={op}
        fresh={fresh}
      />
    </div>
  );
}

export default Calculator;
