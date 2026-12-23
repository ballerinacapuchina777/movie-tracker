import { useSearchParams } from 'react-router-dom';
import type { FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MovieCard } from '@/features/movie-card';
import { MovieSearch } from '@/features/movie-search';
import { MovieCardSkeleton } from '@/shared/ui/MovieCardSkeleton';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { searchMovies } from '@/shared/api/endpoints';
import { useDebounce } from '@/shared/lib/useDebounce';
import styles from './SearchPage.module.css';

const SKELETON_COUNT = 8;
const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 400;

export const SearchPage: FC = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';

  const setQuery = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  };

  const debouncedQuery = useDebounce(query.trim(), DEBOUNCE_MS);

  const input = query.trim();
  const isInputValid = input.length >= MIN_QUERY_LENGTH;
  const isQueryReady = isInputValid && input === debouncedQuery;

  const { data, isLoading, error } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => searchMovies(debouncedQuery),
    enabled: isQueryReady,
  });

  const showSkeletons = isInputValid && (!isQueryReady || isLoading);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.heading}>Поиск фильмов</h1>

        <MovieSearch value={query} onChange={setQuery} />

        {!input && (
          <p className={styles.hint}>Начните вводить название фильма — минимум 2 символа</p>
        )}

        {input && !isInputValid && (
          <p className={styles.hint}>Введите еще один символ</p>
        )}

        {showSkeletons && (
          <div className={styles.grid}>
            {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        )}

        {isQueryReady && error && (
          <ErrorMessage message="Не удалось выполнить поиск. Попробуйте ещё раз." />
        )}

        {isQueryReady && data && (
          <>
            {data.results.length === 0 ? (
              <div className={styles.empty}>
                <p className={styles.emptyTitle}>Ничего не найдено</p>
                <p className={styles.emptyText}>По запросу «{debouncedQuery}» результатов нет</p>
              </div>
            ) : (
              <>
                <p className={styles.resultsCount}>
                  Найдено результатов: {data.total_results.toLocaleString('ru-RU')}
                </p>
                <div className={styles.grid}>
                  {data.results.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
};
