export type Operator = '+' | '-' | '*' | '/' | '%' | '√' | '²';

export type ButtonType = 'number' | 'operator' | 'function' | 'memory' | 'equals' | 'clear';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: Operator | null;
  waitingForOperand: boolean;
  memory: number;
}

export interface CalculationHistory {
  id: string;
  expression: string;
  result: number;
  timestamp: Date;
}

export interface ButtonProps {
  label: string;
  type: ButtonType;
  onClick: () => void;
  value?: string | number;
}

