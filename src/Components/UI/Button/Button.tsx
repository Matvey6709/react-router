import { ReactNode } from 'react';
import styles from './Styles.module.scss';

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
};

export function Button({ children, onClick, type = 'button', fullWidth = false }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} className={`${styles.button} ${fullWidth ? styles.button_fullWidth : ''}`}>
      {children}
    </button>
  );
}
