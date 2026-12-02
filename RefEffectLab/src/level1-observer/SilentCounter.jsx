import { useRef } from 'react'

export default function SilentCounter() {
    const countRef = useRef(0)

    const handleClick = () => {
        countRef.current++
        console.log('Тихий клік:', countRef.current)
    }

    return (
        <div>
            <h3>1.3 Шпигунський лічильник</h3>
            <button onClick={handleClick}>Тихий клік</button>
        </div>
    )
}
