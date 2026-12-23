import type { FC } from 'react';
import { Link } from 'react-router-dom';
import type { WatchlistItem, WatchlistKey } from './useWatchlist';
import { TMDB_IMAGE_BASE_URL, POSTER_SIZES } from '@/shared/config/constants';
import { formatDate } from '@/shared/lib/formatDate';
import styles from './WatchlistCard.module.css';

interface WatchlistCardProps {
  item: WatchlistItem;
  listKey: WatchlistKey;
  onRemove: (list: WatchlistKey, id: number) => void;
}

export const WatchlistCard: FC<WatchlistCardProps> = ({ item, listKey, onRemove }) => {
  const movieLink = { to: `/movie/${item.id}`, state: { fromApp: true } };
  const posterUrl = item.posterPath
    ? `${TMDB_IMAGE_BASE_URL}/${POSTER_SIZES.medium}${item.posterPath}`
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
        <div className={styles.rating}>
          <span>{item.voteAverage.toFixed(1)}</span>
        </div>
      </Link>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link {...movieLink}>{item.title}</Link>
        </h3>
        <p className={styles.year}>{formatDate(item.releaseDate)}</p>
        <button
          className={styles.removeButton}
          onClick={() => onRemove(listKey, item.id)}
          aria-label={`Удалить «${item.title}» из списка`}
        >
          Удалить
        </button>
      </div>
    </article>
  );
};
