import { memo } from 'react';
import styles from './Styles.module.scss';
import { useNavigate } from 'react-router-dom';

const STUDENTS = [
  {
    id: 1,
    name: 'Колпаков Матвей Сергеевич',
    group: 'РИ-250941',
    direction: 'Программная инженерия',
  },
  {
    id: 2,
    name: 'Колпаков Матвей Сергеевич',
    group: 'РИ-250941',
    direction: 'Программная инженерия',
  },
  {
    id: 3,
    name: 'Колпаков Матвей Сергеевич',
    group: 'РИ-250941',
    direction: 'Программная инженерия',
  },
];

function TableComponent() {
  const navigate = useNavigate();

  return (
    <div style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }} className={styles.table}>
      <div className={styles.table__line}>
        <div className={styles.table__title}>
          <p>ФИО</p>
        </div>
        <div className={styles.table__title}>
          <p>Группа</p>
        </div>
        <div className={styles.table__title}>
          <p>Направление подготовки</p>
        </div>
      </div>
      {STUDENTS &&
        STUDENTS.map(student => (
          <div className={styles.table__line} key={student.id} onClick={() => navigate(`/users/${student.id}`)}>
            <div className={styles.table__item}>{student.name}</div>
            <div className={styles.table__item}>{student.group}</div>
            <div style={{ display: 'flex' }} className={styles.table__item}>
              {student.direction}
            </div>
          </div>
        ))}
    </div>
  );
}

export const Table = memo(TableComponent);
