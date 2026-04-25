import { useState } from 'react';
import type { FC } from 'react';
import { useWatchlist, WatchlistCard } from '@/features/my-list';
import type { WatchlistKey } from '@/features/my-list';
import styles from './MyListPage.module.css';

const TABS: { key: WatchlistKey; label: string }[] = [
  { key: 'to-watch', label: 'Хочу посмотреть' },
  { key: 'watched', label: 'Просмотрено' },
];

export const MyListPage: FC = () => {
  const [activeTab, setActiveTab] = useState<WatchlistKey>('to-watch');
  const { removeFromList, getList } = useWatchlist();

  const items = getList(activeTab);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.heading}>Мой список</h1>

        <div className={styles.tabs} role="tablist" aria-label="Вкладки списка">
          {TABS.map((tab) => {
            const count = getList(tab.key).length;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                className={[styles.tab, activeTab === tab.key ? styles.tabActive : ''].join(' ')}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
                {count > 0 && <span className={styles.badge}>{count}</span>}
              </button>
            );
          })}
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true" />
            <p className={styles.emptyTitle}>Список пуст</p>
            <p className={styles.emptyText}>
              {activeTab === 'to-watch'
                ? 'Добавляйте фильмы на страницах фильмов'
                : 'Отмечайте фильмы просмотренными на их страницах'}
            </p>
          </div>
        ) : (
          <div className={styles.grid} role="tabpanel">
            {items.map((item) => (
              <WatchlistCard
                key={item.id}
                item={item}
                listKey={activeTab}
                onRemove={removeFromList}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
