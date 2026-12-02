import { useState } from 'react'
import styles from './PriceCalculator.module.css'

export default function PriceCalculator() {
    const [cardType, setCardType] = useState('gold')

    const discount = cardType === 'gold' ? 20 : 0
    const finalPrice = 100 - discount

    return (
        <div className={styles.card}>
            <h3>3.2 Ланцюгова реакція</h3>
            <select value={cardType} onChange={(e) => setCardType(e.target.value)}>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
                <option value="basic">Basic</option>
            </select>
            <p className={styles.row}>Знижка: {discount}%</p>
            <p className={styles.price}>До сплати: {finalPrice}</p>
        </div>
    )
}
