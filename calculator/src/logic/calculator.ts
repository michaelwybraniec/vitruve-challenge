import { OPERATOR_FUNCTIONS } from './operators';
import type { Operator } from '../types/calculator';

export const calculate = (a: number, operator: Operator, b?: number): number => {
  const fn = OPERATOR_FUNCTIONS[operator];
  if (operator === '√' || operator === '²') {
    return fn(a);
  }
  if (b === undefined) {
    throw new Error('Second operand required for binary operators');
  }
  return fn(a, b);
};

export const evaluateExpression = (expression: string): number => {
  try {
    // Simple evaluation - in production, use proper parser
    const sanitized = expression.replace(/[^0-9+\-*/().%√²\s]/g, '');
    return Function(`"use strict"; return (${sanitized})`)();
  } catch (error) {
    throw new Error('Invalid expression');
  }
};

export const formatNumber = (num: number): string => {
  if (isNaN(num) || !isFinite(num)) return 'Error';
  return num.toString();
};

