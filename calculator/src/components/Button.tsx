import type { FC } from 'react';
import type { ButtonType } from '../types/calculator';

interface ButtonProps {
  label: string;
  type: ButtonType;
  onClick: () => void;
  value?: string | number;
}

export const Button: FC<ButtonProps> = ({ label, onClick, type, value }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      data-type={type}
      data-value={value}
      aria-label={label}
    >
      {label}
    </button>
  );
};

