import type { FC } from 'react';
import styles from './MovieCardSkeleton.module.css';

export const MovieCardSkeleton: FC = () => {
  return (
    <div className={styles.skeleton} aria-hidden="true">
      <div className={styles.poster} />
      <div className={styles.body}>
        <div className={styles.titleLine} />
        <div className={styles.titleLineShort} />
        <div className={styles.meta} />
      </div>
    </div>
  );
};
