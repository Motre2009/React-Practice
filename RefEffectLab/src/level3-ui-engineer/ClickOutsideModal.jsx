import { useEffect, useRef, useState } from 'react'

export default function ClickOutsideModal() {
    const [open, setOpen] = useState(false)
    const modalRef = useRef(null)

    useEffect(() => {
        if (!open) return

        const handleMouseDown = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                setOpen(false)
            }
        }

        document.body.addEventListener('mousedown', handleMouseDown)
        return () => document.body.removeEventListener('mousedown', handleMouseDown)
    }, [open])

    return (
        <div>
            <h3>3.3 Клік назовні</h3>
            {!open && <button onClick={() => setOpen(true)}>Відкрити модалку</button>}
            {open && (
                <div ref={modalRef} style={{ border: '2px solid #6d4fc2', padding: 20, width: 220 }}>
                    Клікни поза цим блоком, щоб закрити
                </div>
            )}
        </div>
    )
}
