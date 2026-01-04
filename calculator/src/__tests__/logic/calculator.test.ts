import { calculate, formatNumber } from '../../logic/calculator';

describe('calculator', () => {
  describe('calculate', () => {
    it('should add two numbers', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    it('should subtract two numbers', () => {
      expect(calculate(5, '-', 3)).toBe(2);
    });

    it('should multiply two numbers', () => {
      expect(calculate(2, '*', 3)).toBe(6);
    });

    it('should divide two numbers', () => {
      expect(calculate(6, '/', 3)).toBe(2);
    });

    it('should throw error on division by zero', () => {
      expect(() => calculate(5, '/', 0)).toThrow('Division by zero');
    });

    it('should calculate percentage', () => {
      expect(calculate(100, '%', 20)).toBe(20);
    });

    it('should calculate square root', () => {
      expect(calculate(9, '√')).toBe(3);
    });

    it('should calculate square', () => {
      expect(calculate(3, '²')).toBe(9);
    });
  });

  describe('formatNumber', () => {
    it('should format valid number', () => {
      expect(formatNumber(123)).toBe('123');
    });

    it('should return Error for NaN', () => {
      expect(formatNumber(NaN)).toBe('Error');
    });

    it('should return Error for Infinity', () => {
      expect(formatNumber(Infinity)).toBe('Error');
    });
  });
});

