import { useEffect, useState } from 'react'

function ColorBox({ color }) {
    useEffect(() => {
        console.log(`Колір змінився на: ${color}`)
    }, [color])

    return <div style={{ width: 100, height: 100, background: color, marginBottom: 8 }} />
}

export default function ColorDetector() {
    const [color, setColor] = useState('red')

    return (
        <div>
            <h3>2.2 Детектор зміни кольору</h3>
            <ColorBox color={color} />
            <button onClick={() => setColor('red')}>Red</button>
            <button onClick={() => setColor('blue')}>Blue</button>
            <button onClick={() => setColor('green')}>Green</button>
        </div>
    )
}
