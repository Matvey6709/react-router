import { Button } from '@/Components/UI/Button';
import { Input } from '@/Components/UI/Input';
import styles from './Styles.module.scss';

export function AddUserPopup() {
  return (
    <div className={styles.addUserPopup}>
      <h1>Добавление пользователя</h1>
      <form noValidate onSubmit={event => event.preventDefault()}>
        <Input name="surname" label="Фамилия" />
        <Input name="name" label="Имя" />
        <Input name="patronymic" label="Отчество" />
        <Input name="email" label="Почта" />
        <Input name="password.first" label="Пароль" type="password" />
        <Input name="password.repeat" label="Повторите пароль" type="password" />
        <Button type="submit">Добавить</Button>
      </form>
    </div>
  );
}
