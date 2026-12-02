import { useEffect, useRef, useState } from 'react'

export default function AutoScrollChat() {
    const [messages, setMessages] = useState(['Привіт!'])
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const addMessage = () => setMessages((prev) => [...prev, `Повідомлення №${prev.length + 1}`])

    return (
        <div>
            <h3>3.1 Авто-скрол чату</h3>
            <div style={{ height: 120, overflowY: 'scroll', border: '1px solid #888', padding: 8 }}>
                {messages.map((m, i) => (
                    <p key={i}>{m}</p>
                ))}
                <div ref={messagesEndRef} />
            </div>
            <button onClick={addMessage}>Додати повідомлення</button>
        </div>
    )
}
