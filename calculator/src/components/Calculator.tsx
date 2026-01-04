import type { FC } from 'react';
import { useCalculator } from '../hooks/useCalculator';
import { useKeyboard } from '../hooks/useKeyboard';
import { useHistory } from '../hooks/useHistory';
import { Display } from './Display';
import { Button } from './Button';
import { HistoryPanel } from './HistoryPanel';

export const Calculator: FC = () => {
  const {
    display,
    inputNumber,
    inputOperator,
    performCalculation,
    clear,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
  } = useCalculator();
  
  const { addHistory } = useHistory();

  const handleKeyPress = (key: string) => {
    if (/[0-9]/.test(key)) {
      inputNumber(key);
    } else if (key === '+') inputOperator('+');
    else if (key === '-') inputOperator('-');
    else if (key === '*') inputOperator('*');
    else if (key === '/') inputOperator('/');
    else if (key === '%') inputOperator('%');
    else if (key === 'r') inputOperator('√');
    else if (key === '^') inputOperator('²');
  };

  const handleCalculate = () => {
    const result = performCalculation();
    if (result !== null) {
      // Add to history - would need expression tracking
      addHistory(`${display}`, result);
    }
  };

  useKeyboard(handleKeyPress, handleCalculate, clear, () => {
    // Backspace handler
    if (display.length > 1) {
      // Simplified - would need proper state management
    }
  });

  return (
    <div>
      <HistoryPanel />
      <Display value={display} />
      <div>
        <Button label="MC" type="memory" onClick={memoryClear} />
        <Button label="MR" type="memory" onClick={memoryRecall} />
        <Button label="M-" type="memory" onClick={memorySubtract} />
        <Button label="M+" type="memory" onClick={memoryAdd} />
      </div>
      <div>
        <Button label="C" type="clear" onClick={clear} />
        <Button label="%" type="operator" onClick={() => inputOperator('%')} />
        <Button label="√" type="operator" onClick={() => inputOperator('√')} />
        <Button label="x²" type="operator" onClick={() => inputOperator('²')} />
      </div>
      <div>
        {[7, 8, 9, '/'].map((val) => (
          <Button
            key={val}
            label={String(val)}
            type={val === '/' ? 'operator' : 'number'}
            onClick={() => (val === '/' ? inputOperator('/') : inputNumber(String(val)))}
            value={val}
          />
        ))}
      </div>
      <div>
        {[4, 5, 6, '*'].map((val) => (
          <Button
            key={val}
            label={String(val)}
            type={val === '*' ? 'operator' : 'number'}
            onClick={() => (val === '*' ? inputOperator('*') : inputNumber(String(val)))}
            value={val}
          />
        ))}
      </div>
      <div>
        {[1, 2, 3, '-'].map((val) => (
          <Button
            key={val}
            label={String(val)}
            type={val === '-' ? 'operator' : 'number'}
            onClick={() => (val === '-' ? inputOperator('-') : inputNumber(String(val)))}
            value={val}
          />
        ))}
      </div>
      <div>
        <Button label="0" type="number" onClick={() => inputNumber('0')} value={0} />
        <Button label="." type="number" onClick={() => inputNumber('.')} value="." />
        <Button label="+" type="operator" onClick={() => inputOperator('+')} value="+" />
        <Button label="=" type="equals" onClick={handleCalculate} value="=" />
      </div>
    </div>
  );
};

