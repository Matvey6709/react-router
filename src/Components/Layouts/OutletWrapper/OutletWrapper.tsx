import { Outlet, useParams } from 'react-router-dom';
import { Header } from '@/Components/Widgets/Header';
import { LeftLinks } from '@/Components/Widgets/LeftLinks/LeftLinks';
import styles from './Styles.module.scss';

export function OutletWrapper() {
  const { userId = '1' } = useParams();
  const links = [
    { name: 'Главная', link: '/' },
    { name: 'Пользователи', link: '/users' },
    { name: 'Добавить пользователя', link: '/users/create' },
    { name: `Пользователь ${userId}`, link: `/users/${userId}` },
  ];

  return (
    <>
      <Header />
      <div className={styles.layout}>
        <LeftLinks links={links} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
