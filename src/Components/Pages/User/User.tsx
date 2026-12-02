import { JSX, memo } from 'react';
import styles from './Styles.module.scss';
import { useParams } from 'react-router-dom';

function UserComponent(): JSX.Element {
  const { userId } = useParams();

  return <h1 className={styles.user}>Пользователь с ID: {userId}</h1>;
}

export const User = memo(UserComponent);
