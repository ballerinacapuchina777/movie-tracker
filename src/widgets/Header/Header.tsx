import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import type { FC } from 'react';
import styles from './Header.module.css';

export const Header: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const getNavClass = ({ isActive }: { isActive: boolean }): string =>
    [styles.navLink, isActive ? styles.navLinkActive : ''].filter(Boolean).join(' ');

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} aria-label="Movie Tracker — на главную">
          <span className={styles.logoIcon} aria-hidden="true" />
          Movie Tracker
        </Link>

        <button
          className={[styles.burger, menuOpen ? styles.burgerOpen : ''].join(' ')}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>

        <nav
          id="main-nav"
          className={[styles.nav, menuOpen ? styles.navOpen : ''].join(' ')}
          aria-label="Основная навигация"
        >
          <NavLink to="/" end className={getNavClass} onClick={() => setMenuOpen(false)}>
            Главная
          </NavLink>
          <NavLink to="/search" className={getNavClass} onClick={() => setMenuOpen(false)}>
            Поиск
          </NavLink>
          <NavLink to="/my-list" className={getNavClass} onClick={() => setMenuOpen(false)}>
            Мой список
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
