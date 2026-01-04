import { useState, useCallback } from 'react';
import { calculate, formatNumber } from '../logic/calculator';
import { validateDivision } from '../logic/validator';
import type { Operator } from '../types/calculator';

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [memory, setMemory] = useState(0);

  const inputNumber = useCallback((num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  }, [display, waitingForOperand]);

  const inputOperator = useCallback((nextOperator: Operator) => {
    try {
      const inputValue = parseFloat(display);

      if (previousValue === null) {
        setPreviousValue(inputValue);
      } else if (operator) {
        // Validate before calculation
        if (operator === '/' && inputValue === 0) {
          validateDivision(inputValue);
        }
        const result = calculate(previousValue, operator, inputValue);
        setDisplay(formatNumber(result));
        setPreviousValue(result);
      }

      setWaitingForOperand(true);
      setOperator(nextOperator);
    } catch {
      setDisplay('Error');
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  }, [display, previousValue, operator]);

  const performCalculation = useCallback(() => {
    if (previousValue !== null && operator) {
      const inputValue = parseFloat(display);
      const result = calculate(previousValue, operator, inputValue);
      setDisplay(formatNumber(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
      return result;
    }
    return null;
  }, [display, previousValue, operator]);

  const clear = useCallback(() => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  }, []);

  const memoryAdd = useCallback(() => {
    setMemory(memory + parseFloat(display));
  }, [memory, display]);

  const memorySubtract = useCallback(() => {
    setMemory(memory - parseFloat(display));
  }, [memory, display]);

  const memoryRecall = useCallback(() => {
    setDisplay(formatNumber(memory));
    setWaitingForOperand(true);
  }, [memory]);

  const memoryClear = useCallback(() => {
    setMemory(0);
  }, []);

  return {
    display,
    memory,
    inputNumber,
    inputOperator,
    performCalculation,
    clear,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
  };
};

