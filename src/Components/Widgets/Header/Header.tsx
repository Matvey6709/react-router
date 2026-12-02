import { JSX, memo } from 'react';
import styles from './Styles.module.scss';
import { Button } from '@/Components/UI/Button';
import { Link, useNavigate } from 'react-router-dom';

function HeaderComponent(): JSX.Element {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.header__logo}>
        ИНФОРМАЦИЯ О СТУДЕНТАХ
      </Link>
      <Button onClick={() => navigate('/login')}>Выйти</Button>
    </header>
  );
}

export const Header = memo(HeaderComponent);
