import { JSX, memo } from 'react';
import styles from './Styles.module.scss';
import { Link } from 'react-router-dom';

function NotFoundPageComponent(): JSX.Element {
  return (
    <div className={styles.container}>
      <h1>404</h1>
      <p>Страница не найдена.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
}

export const NotFoundPage = memo(NotFoundPageComponent);
