export const isValidNumber = (value: string): boolean => {
  if (value === '' || value.trim() === '') return false;
  return !isNaN(Number(value)) && isFinite(Number(value));
};

export const isValidExpression = (expression: string): boolean => {
  try {
    const sanitized = expression.replace(/[^0-9+\-*/().%√²\s]/g, '');
    if (sanitized.length === 0) return false;
    
    // Check for balanced parentheses
    let count = 0;
    for (const char of sanitized) {
      if (char === '(') count++;
      if (char === ')') count--;
      if (count < 0) return false;
    }
    return count === 0;
  } catch {
    return false;
  }
};

export const validateDivision = (divisor: number): void => {
  if (divisor === 0) {
    throw new Error('Division by zero');
  }
};

export const validateSquareRoot = (value: number): void => {
  if (value < 0) {
    throw new Error('Square root of negative number');
  }
};

