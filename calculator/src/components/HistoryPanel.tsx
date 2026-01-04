import { useState } from 'react';
import type { FC } from 'react';
import { useHistory } from '../hooks/useHistory';

export const HistoryPanel: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { history, clearHistory } = useHistory();

  if (!isOpen) {
    return (
      <button type="button" onClick={() => setIsOpen(true)} aria-label="Show history">
        History
      </button>
    );
  }

  return (
    <div>
      <div>
        <h2>Calculation History</h2>
        <button type="button" onClick={() => setIsOpen(false)} aria-label="Hide history">
          Close
        </button>
        <button type="button" onClick={clearHistory} aria-label="Clear history">
          Clear
        </button>
      </div>
      <ul>
        {history.length === 0 ? (
          <li>No calculations yet</li>
        ) : (
          history.map((entry) => (
            <li key={entry.id}>
              <div>{entry.expression} = {entry.result}</div>
              <div>{entry.timestamp.toLocaleTimeString()}</div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

