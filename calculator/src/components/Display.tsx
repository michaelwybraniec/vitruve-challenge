import type { FC } from 'react';

interface DisplayProps {
  value: string;
}

export const Display: FC<DisplayProps> = ({ value }) => {
  return (
    <div role="textbox" aria-label="Calculator display">
      {value}
    </div>
  );
};

