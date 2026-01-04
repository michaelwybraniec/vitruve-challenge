import type { Operator } from '../types/calculator';

export const OPERATOR_PRECEDENCE: Record<Operator, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '%': 3,
  '√': 4,
  '²': 4,
};

export const OPERATOR_FUNCTIONS: Record<Operator, (a: number, b?: number) => number> = {
  '+': (a: number, b?: number) => {
    if (b === undefined) throw new Error('Second operand required');
    return a + b;
  },
  '-': (a: number, b?: number) => {
    if (b === undefined) throw new Error('Second operand required');
    return a - b;
  },
  '*': (a: number, b?: number) => {
    if (b === undefined) throw new Error('Second operand required');
    return a * b;
  },
  '/': (a: number, b?: number) => {
    if (b === undefined) throw new Error('Second operand required');
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  },
  '%': (a: number, b?: number) => {
    if (b === undefined) throw new Error('Second operand required');
    return (a * b) / 100;
  },
  '√': (a: number) => {
    if (a < 0) throw new Error('Square root of negative number');
    return Math.sqrt(a);
  },
  '²': (a: number) => a * a,
};

export const isOperator = (value: string): value is Operator => {
  return value in OPERATOR_FUNCTIONS;
};

export const getPrecedence = (op: Operator): number => OPERATOR_PRECEDENCE[op];

