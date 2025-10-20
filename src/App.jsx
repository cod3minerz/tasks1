import { useState } from 'react';
import styles from './App.module.css';

function App() {
	const [value, setValue] = useState('');
	const [list, setList] = useState([]);
	const [error, setError] = useState('');
	const [isValueValid, setIsValueValid] = useState(false);

	const onInputButtonClick = () => {
		const promptValue = prompt().trim();
		if (promptValue.length >= 3) {
			setIsValueValid(true);
			setValue(promptValue);
			setError('');
		} else {
			setIsValueValid(false);
			setError('Введенное значение должно содержать минимум 3 символа');
		}
	};

	const onAddButtonClick = () => {
		if (isValueValid) {
			const updatedList = [
				...list,
				{
					id: Date.now(),
					value: value,
					date: new Date().toLocaleString('ru-RU').replace(',', ''),
				},
			];
			setList(updatedList);
		}
	};

	return (
		<div className={styles.app}>
			<h1 className={styles['page-heading']}>Ввод значения</h1>
			<p className={styles['no-margin-text']}>
				Текущее значение <code>value</code>: "
				<output className={styles['current-value']}>{value}</output>"
			</p>
			{error !== '' ? <div className={styles.error}>{error}</div> : ''}
			<div className={styles['buttons-container']}>
				<button className={styles.button} onClick={onInputButtonClick}>
					Ввести новое
				</button>
				<button
					className={styles.button}
					disabled={!isValueValid}
					onClick={onAddButtonClick}
				>
					Добавить в список
				</button>
			</div>
			<div className={styles['list-container']}>
				<h2 className={styles['list-heading']}>Список:</h2>
				<ul className={styles.list}>
					{list.length > 0 ? (
						list.map((item) => (
							<li className={styles['list-item']} key={item.id}>
								{`${item.value} [${item.date}]`}
							</li>
						))
					) : (
						<p className={styles['no-margin-text']}>Нет добавленных элементов</p>
					)}
				</ul>
			</div>
		</div>
	);
}

export default App;
