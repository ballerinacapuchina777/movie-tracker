import type { FC } from 'react';
import styles from './Spinner.module.css';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner: FC<SpinnerProps> = ({ size = 'md' }) => {
  return (
    <div className={styles.container}>
      <div
        className={[styles.spinner, styles[size]].join(' ')}
        role="status"
        aria-label="Загрузка..."
      />
    </div>
  );
};
