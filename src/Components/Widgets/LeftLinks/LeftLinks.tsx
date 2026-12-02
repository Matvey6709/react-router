import { memo } from 'react';
import styles from './LeftLinks.module.scss';
import { Link, useLocation } from 'react-router-dom';

type LeftLinksComponentProps = {
  links: { name: string; link: string }[];
};

function LeftLinksComponent({ links }: LeftLinksComponentProps) {
  const { pathname } = useLocation();

  return (
    <nav className={styles.container} aria-label="Меню">
      <ul className={styles.container__links}>
        {links.map(el => (
          <li key={el.link}>
            <Link
              to={el.link}
              className={`${styles.container__link} ${pathname === el.link ? styles.container__link_active : ''}`}
              aria-current={pathname === el.link ? 'page' : undefined}
            >
              {el.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const LeftLinks = memo(LeftLinksComponent);
