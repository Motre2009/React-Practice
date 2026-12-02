import { useEffect, useRef, useState } from 'react'

export default function PrevValueCounter() {
    const [count, setCount] = useState(5)
    const prevCount = useRef(count)

    useEffect(() => {
        prevCount.current = count
    }, [count])

    return (
        <div>
            <h3>2.3 Попереднє значення</h3>
            <p>
                Поточне: {count}, Було: {prevCount.current}
            </p>
            <button onClick={() => setCount(count - 1)}>−</button>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    )
}
