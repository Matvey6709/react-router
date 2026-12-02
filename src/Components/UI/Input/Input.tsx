import styles from './Styles.module.scss';

type InputProps = {
  name: string;
  label: string;
  type?: 'text' | 'password';
};

export function Input({ name, label, type = 'text' }: InputProps) {
  return (
    <div>
      <label htmlFor={name} className={styles.input__labelBlock}>
        {label}
      </label>
      <div className={styles.input}>
        <input id={name} name={name} type={type} placeholder={label} className={styles.input__input} />
      </div>
    </div>
  );
}
