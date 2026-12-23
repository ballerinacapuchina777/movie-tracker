import type { FC } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '@/shared/api/types';
import { TMDB_IMAGE_BASE_URL, POSTER_SIZES } from '@/shared/config/constants';
import { formatDate } from '@/shared/lib/formatDate';
import styles from './MovieCard.module.css';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: FC<MovieCardProps> = ({ movie }) => {
  const movieLink = { to: `/movie/${movie.id}`, state: { fromApp: true } };
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE_URL}/${POSTER_SIZES.medium}${movie.poster_path}`
    : null;

  return (
    <article className={styles.card}>
      <Link {...movieLink} className={styles.posterLink} tabIndex={-1} aria-hidden="true">
        {posterUrl ? (
          <img src={posterUrl} alt="" className={styles.poster} loading="lazy" />
        ) : (
          <div className={styles.posterPlaceholder}>
            <span>Нет постера</span>
          </div>
        )}
        <div className={styles.rating} aria-label={`Рейтинг: ${movie.vote_average.toFixed(1)}`}>
          <span>{movie.vote_average.toFixed(1)}</span>
        </div>
      </Link>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link {...movieLink}>{movie.title}</Link>
        </h3>
        <p className={styles.year}>{formatDate(movie.release_date)}</p>
      </div>
    </article>
  );
};
