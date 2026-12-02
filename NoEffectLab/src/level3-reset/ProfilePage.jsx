import { useState } from 'react'
import styles from './ProfilePage.module.css'

export default function ProfilePage({ userId }) {
    const [comment, setComment] = useState('')

    return (
        <div>
            <p className={styles.user}>Користувач №{userId}</p>
            <input placeholder="Коментар до користувача" value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
    )
}
