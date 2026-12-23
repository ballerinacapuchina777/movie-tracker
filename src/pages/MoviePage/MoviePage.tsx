import type { FC } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Spinner } from '@/shared/ui/Spinner';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Button } from '@/shared/ui/Button';
import { getMovieDetails, getMovieCredits } from '@/shared/api/endpoints';
import { useWatchlist } from '@/features/my-list';
import { TMDB_IMAGE_BASE_URL, POSTER_SIZES, BACKDROP_SIZES, PROFILE_SIZES } from '@/shared/config/constants';
import { formatDate } from '@/shared/lib/formatDate';
import { formatRuntime } from '@/shared/lib/formatRuntime';
import styles from './MoviePage.module.css';

const TOP_CAST_COUNT = 6;

export const MoviePage: FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleBack = () => {
    if (state?.fromApp) navigate(-1);
    else navigate('/', { replace: true });
  };

  const { id } = useParams<{ id: string }>();
  const movieId = id ? parseInt(id, 10) : null;
  const isValidId = movieId !== null && !isNaN(movieId);

  const { addToList, isInList } = useWatchlist();

  const {
    data: movie,
    isLoading: movieLoading,
    error: movieError,
  } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: () => {
      if (!isValidId || movieId === null) throw new Error('Некорректный ID фильма');
      return getMovieDetails(movieId);
    },
    enabled: isValidId,
  });

  const { data: credits, isLoading: creditsLoading } = useQuery({
    queryKey: ['credits', movieId],
    queryFn: () => {
      if (!isValidId || movieId === null) throw new Error('Некорректный ID фильма');
      return getMovieCredits(movieId);
    },
    enabled: isValidId,
  });

  if (!isValidId) {
    return <ErrorMessage message="Некорректный ID фильма." />;
  }

  if (movieLoading || creditsLoading) {
    return <Spinner size="lg" />;
  }

  if (movieError || !movie) {
    return <ErrorMessage message="Не удалось загрузить информацию о фильме." />;
  }

  const isToWatch = isInList('to-watch', movie.id);
  const isWatched = isInList('watched', movie.id);

  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE_URL}/${POSTER_SIZES.large}${movie.poster_path}`
    : null;

  const backdropUrl = movie.backdrop_path
    ? `${TMDB_IMAGE_BASE_URL}/${BACKDROP_SIZES.large}${movie.backdrop_path}`
    : null;

  const topCast = credits?.cast.slice(0, TOP_CAST_COUNT) ?? [];

  const handleAddToWatch = () => {
    addToList('to-watch', {
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      releaseDate: movie.release_date,
      voteAverage: movie.vote_average,
    });
  };

  const handleMarkWatched = () => {
    addToList('watched', {
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      releaseDate: movie.release_date,
      voteAverage: movie.vote_average,
    });
  };

  return (
    <main className={styles.page}>
      {backdropUrl && (
        <div
          className={styles.backdrop}
          style={{ backgroundImage: `url(${backdropUrl})` }}
          aria-hidden="true"
        />
      )}

      <div className={styles.container}>
        <button type="button" className={styles.backLink} onClick={handleBack}>
          ← Назад
        </button>

        <div className={styles.content}>
          <aside className={styles.posterSide}>
            {posterUrl ? (
              <img src={posterUrl} alt={`Постер фильма «${movie.title}»`} className={styles.poster} />
            ) : (
              <div className={styles.posterPlaceholder}>
                <span>Нет постера</span>
              </div>
            )}
          </aside>

          <div className={styles.info}>
            <h1 className={styles.title}>{movie.title}</h1>

            <div className={styles.meta}>
              <span className={styles.metaItem}>{formatDate(movie.release_date)}</span>
              <span className={styles.separator} aria-hidden="true" />
              <span className={styles.metaItem} aria-label={`Рейтинг ${movie.vote_average.toFixed(1)}`}>
                ★ {movie.vote_average.toFixed(1)}
              </span>
              <span className={styles.separator} aria-hidden="true" />
              <span className={styles.metaItem}>{formatRuntime(movie.runtime)}</span>
            </div>

            {movie.genres.length > 0 && (
              <ul className={styles.genres} aria-label="Жанры">
                {movie.genres.map((genre) => (
                  <li key={genre.id} className={styles.genre}>
                    {genre.name}
                  </li>
                ))}
              </ul>
            )}

            {movie.tagline && <p className={styles.tagline}>«{movie.tagline}»</p>}

            {movie.overview && <p className={styles.overview}>{movie.overview}</p>}

            <div className={styles.actions}>
              <Button
                variant={isToWatch ? 'secondary' : 'primary'}
                onClick={handleAddToWatch}
                disabled={isWatched}
                aria-pressed={isToWatch}
              >
                {isToWatch ? '✓ В списке просмотра' : '+ В список просмотра'}
              </Button>
              <Button
                variant={isWatched ? 'secondary' : 'ghost'}
                onClick={handleMarkWatched}
                aria-pressed={isWatched}
              >
                {isWatched ? '✓ Просмотрено' : 'Отметить просмотренным'}
              </Button>
            </div>

            {topCast.length > 0 && (
              <section className={styles.cast}>
                <h2 className={styles.castHeading}>В ролях</h2>
                <div className={styles.castGrid}>
                  {topCast.map((member) => (
                    <div key={member.id} className={styles.castMember}>
                      {member.profile_path ? (
                        <img
                          src={`${TMDB_IMAGE_BASE_URL}/${PROFILE_SIZES.medium}${member.profile_path}`}
                          alt={member.name}
                          className={styles.castPhoto}
                          loading="lazy"
                        />
                      ) : (
                        <div className={styles.castPhotoPlaceholder} aria-hidden="true" />
                      )}
                      <p className={styles.castName}>{member.name}</p>
                      <p className={styles.castCharacter}>{member.character}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
