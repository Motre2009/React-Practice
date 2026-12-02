import { useEffect, useState } from 'react'

export default function PageTitleCounter() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        document.title = `Кліків: ${count}`
    }, [count])

    return (
        <div>
            <h3>1.2 Заголовок сторінки</h3>
            <button onClick={() => setCount(count + 1)}>Кліків: {count}</button>
        </div>
    )
}
