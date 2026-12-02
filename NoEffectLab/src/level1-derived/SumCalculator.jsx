import { useState } from 'react'
import styles from './SumCalculator.module.css'

export default function SumCalculator() {
    const [a, setA] = useState(0)
    const [b, setB] = useState(0)

    const sum = a + b

    return (
        <div className={styles.card}>
            <h3>1.1 Калькулятор суми</h3>
            <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} />
            <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} />
            <p className={styles.result}>Сума: {sum}</p>
        </div>
    )
}
