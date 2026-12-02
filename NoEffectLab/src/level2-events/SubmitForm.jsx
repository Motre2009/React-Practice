import { useState } from 'react'
import styles from './SubmitForm.module.css'

function postDataToApi(data) {
    console.log('Відправлено на API:', Object.fromEntries(data))
}

export default function SubmitForm() {
    const [sent, setSent] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        const data = new FormData(e.target)
        postDataToApi(data)
        setSent(true)
    }

    return (
        <form className={styles.card} onSubmit={handleSubmit}>
            <h3>2.1 Відправка форми</h3>
            <input name="name" placeholder="Ім'я" required onChange={() => setSent(false)} />
            <input name="email" type="email" placeholder="Email" required onChange={() => setSent(false)} />
            <button type="submit">Відправити</button>
            {sent && <p className={styles.status}>Дані відправлено (дивись консоль)</p>}
        </form>
    )
}
