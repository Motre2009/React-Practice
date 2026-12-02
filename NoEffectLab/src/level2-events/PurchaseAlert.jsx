import { useState } from 'react'
import styles from './PurchaseAlert.module.css'

const PRODUCTS = ['Яблуко', 'Хліб', 'Молоко']

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem('cart')) ?? []
    } catch {
        return []
    }
}

export default function PurchaseAlert() {
    const [cart, setCart] = useState(loadCart)

    function buyItem(item) {
        const next = [...cart, item]
        setCart(next)
        localStorage.setItem('cart', JSON.stringify(next))
        alert('Товар додано!')
    }

    function clearCart() {
        setCart([])
        localStorage.removeItem('cart')
    }

    return (
        <div className={styles.card}>
            <h3>2.2 Сповіщення про покупку</h3>
            <div>
                {PRODUCTS.map((p) => (
                    <button key={p} onClick={() => buyItem(p)}>
                        {p}
                    </button>
                ))}
            </div>
            <p className={styles.cart}>Кошик: {cart.length > 0 ? cart.join(', ') : 'порожній'}</p>
            <button className={styles.clear} onClick={clearCart}>
                Очистити кошик
            </button>
        </div>
    )
}
