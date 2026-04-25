import type { FC } from 'react';
import { Input } from '@/shared/ui/Input';
import styles from './MovieSearch.module.css';

interface MovieSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const MovieSearch: FC<MovieSearchProps> = ({
  value,
  onChange,
  placeholder = 'Введите название фильма...',
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrap}>
        <span className={styles.searchIcon} aria-hidden="true" />
        <Input
          id="movie-search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Поиск фильмов"
          autoComplete="off"
          autoFocus
          className={styles.input}
        />
      </div>
    </div>
  );
};
