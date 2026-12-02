import { Button } from '@/Components/UI/Button';
import { Input } from '@/Components/UI/Input';
import styles from './Styles.module.scss';

export function Login() {
  return (
    <div className={styles.container}>
      <form className={styles.container__form} noValidate onSubmit={event => event.preventDefault()}>
        <h1 className={styles.container__title}>Вход</h1>
        <Input name="username" label="Логин" />
        <Input name="password" label="Пароль" type="password" />
        <Button type="submit" fullWidth>
          Войти
        </Button>
      </form>
    </div>
  );
}
