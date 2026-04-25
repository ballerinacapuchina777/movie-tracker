import type { FC } from 'react';
import styles from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message?: string;
}

export const ErrorMessage: FC<ErrorMessageProps> = ({
  message = 'Произошла ошибка. Попробуйте позже.',
}) => {
  return (
    <div className={styles.wrapper} role="alert">
      <span className={styles.icon} aria-hidden="true" />
      <div>
        <p className={styles.title}>Что-то пошло не так</p>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
};
