import { useState } from 'react'
import styles from './FullName.module.css'

export default function FullName() {
    const [firstName, setFirstName] = useState('Ivan')
    const [lastName, setLastName] = useState('Petrov')

    const fullName = `${firstName} ${lastName}`

    return (
        <div className={styles.card}>
            <h3>1.3 Повне ім'я</h3>
            <input placeholder="Ім'я" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <input placeholder="Прізвище" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <p className={styles.result}>{fullName}</p>
        </div>
    )
}
