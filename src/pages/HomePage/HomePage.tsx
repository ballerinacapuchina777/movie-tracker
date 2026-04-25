import type { FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MovieCard } from '@/features/movie-card';
import { MovieCardSkeleton } from '@/shared/ui/MovieCardSkeleton';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { getTrending } from '@/shared/api/endpoints';
import styles from './HomePage.module.css';

const SKELETON_COUNT = 12;

export const HomePage: FC = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['trending'],
    queryFn: getTrending,
  });

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.heading}>В тренде на этой неделе</h1>

        {isLoading && (
          <div className={styles.grid}>
            {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <ErrorMessage message="Не удалось загрузить популярные фильмы. Проверьте токен TMDB." />
        )}

        {data && (
          <div className={styles.grid}>
            {data.results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
