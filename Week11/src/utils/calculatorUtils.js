export const OPS = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
};

export const SYMBOL = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

// Prevent floating-point precision issues
export const formatNumber = (number) => {
  return String(parseFloat(number.toPrecision(12)));
};
