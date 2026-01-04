import { isValidNumber, isValidExpression, validateDivision, validateSquareRoot } from '../../logic/validator';

describe('validator', () => {
  describe('isValidNumber', () => {
    it('should validate valid numbers', () => {
      expect(isValidNumber('123')).toBe(true);
      expect(isValidNumber('12.34')).toBe(true);
      expect(isValidNumber('-5')).toBe(true);
    });

    it('should reject invalid numbers', () => {
      expect(isValidNumber('abc')).toBe(false);
      expect(isValidNumber('')).toBe(false);
    });
  });

  describe('isValidExpression', () => {
    it('should validate valid expressions', () => {
      expect(isValidExpression('2+3')).toBe(true);
      expect(isValidExpression('(2+3)*4')).toBe(true);
    });

    it('should reject invalid expressions', () => {
      expect(isValidExpression('')).toBe(false);
      expect(isValidExpression('(2+3')).toBe(false);
      expect(isValidExpression('2+3)')).toBe(false);
    });
  });

  describe('validateDivision', () => {
    it('should allow non-zero divisor', () => {
      expect(() => validateDivision(5)).not.toThrow();
    });

    it('should throw on division by zero', () => {
      expect(() => validateDivision(0)).toThrow('Division by zero');
    });
  });

  describe('validateSquareRoot', () => {
    it('should allow non-negative numbers', () => {
      expect(() => validateSquareRoot(9)).not.toThrow();
      expect(() => validateSquareRoot(0)).not.toThrow();
    });

    it('should throw on negative numbers', () => {
      expect(() => validateSquareRoot(-1)).toThrow('Square root of negative number');
    });
  });
});

