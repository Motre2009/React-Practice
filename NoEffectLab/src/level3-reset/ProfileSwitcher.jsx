import { useState } from 'react'
import ProfilePage from './ProfilePage'
import styles from './ProfileSwitcher.module.css'

export default function ProfileSwitcher() {
    const [userId, setUserId] = useState(1)

    return (
        <div className={styles.card}>
            <h3>3.1 Очищення профілю</h3>
            <div>
                {[1, 2, 3].map((id) => (
                    <button
                        key={id}
                        className={id === userId ? styles.active : styles.inactive}
                        onClick={() => setUserId(id)}
                    >
                        Юзер {id}
                    </button>
                ))}
            </div>
            <ProfilePage key={userId} userId={userId} />
        </div>
    )
}
