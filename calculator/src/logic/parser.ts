import { OPERATOR_PRECEDENCE, OPERATOR_FUNCTIONS } from './operators';
import type { Operator } from '../types/calculator';

export const parseExpression = (expression: string): number => {
  // Simple infix to postfix conversion and evaluation
  const tokens = tokenize(expression);
  const output: (number | Operator)[] = [];
  const operators: (Operator | '(')[] = [];

  for (const token of tokens) {
    if (typeof token === 'number') {
      output.push(token);
    } else if (token === '(') {
      operators.push(token);
    } else if (token === ')') {
      while (operators.length > 0 && operators[operators.length - 1] !== '(') {
        output.push(operators.pop() as Operator);
      }
      operators.pop(); // Remove '('
    } else if (token in OPERATOR_FUNCTIONS) {
      const op = token as Operator;
      while (
        operators.length > 0 &&
        operators[operators.length - 1] !== '(' &&
        OPERATOR_PRECEDENCE[operators[operators.length - 1] as Operator] >= OPERATOR_PRECEDENCE[op]
      ) {
        output.push(operators.pop() as Operator);
      }
      operators.push(op);
    }
  }

  while (operators.length > 0) {
    output.push(operators.pop() as Operator);
  }

  return evaluatePostfix(output);
};

const tokenize = (expression: string): (number | string)[] => {
  const tokens: (number | string)[] = [];
  let current = '';

  for (let i = 0; i < expression.length; i++) {
    const char = expression[i];
    if (char === ' ') continue;

    if (/\d|\./.test(char)) {
      current += char;
    } else {
      if (current) {
        tokens.push(parseFloat(current));
        current = '';
      }
      tokens.push(char);
    }
  }

  if (current) {
    tokens.push(parseFloat(current));
  }

  return tokens;
};

const evaluatePostfix = (tokens: (number | Operator)[]): number => {
  const stack: number[] = [];

  for (const token of tokens) {
    if (typeof token === 'number') {
      stack.push(token);
    } else {
      const op = token;
      if (op === '√' || op === '²') {
        const a = stack.pop();
        if (a === undefined) throw new Error('Invalid expression');
        stack.push(OPERATOR_FUNCTIONS[op](a));
      } else {
        const b = stack.pop();
        const a = stack.pop();
        if (a === undefined || b === undefined) throw new Error('Invalid expression');
        stack.push(OPERATOR_FUNCTIONS[op](a, b));
      }
    }
  }

  if (stack.length !== 1) throw new Error('Invalid expression');
  return stack[0];
};

