import { useEffect, useState } from 'react'

function Timer() {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const id = setInterval(() => {
            setSeconds((s) => s + 1)
            console.log('tick')
        }, 1000)

        return () => clearInterval(id)
    }, [])

    return <p>Секунд: {seconds}</p>
}

export default function TimerToggle() {
    const [show, setShow] = useState(true)

    return (
        <div>
            <h3>3.2 Таймер із очищенням</h3>
            <button onClick={() => setShow(!show)}>Показати/Сховати таймер</button>
            {show && <Timer />}
        </div>
    )
}
