import { useEffect, useRef } from 'react'

export default function AutoFocusForm() {
    const inputRef = useRef(null)

    useEffect(() => {
        inputRef.current.focus()
    }, [])

    return (
        <form>
            <h3>1.1 Автофокус</h3>
            <input ref={inputRef} placeholder="Логін" />
            <input type="password" placeholder="Пароль" />
        </form>
    )
}
