import { useRef } from 'react'

export default function VideoPlayer() {
    const videoRef = useRef(null)

    return (
        <div>
            <h3>2.1 Відеоплеєр</h3>
            <video ref={videoRef} src="https://www.w3schools.com/html/mov_bbb.mp4" width="300" />
            <div>
                <button onClick={() => videoRef.current.play()}>Play</button>
                <button onClick={() => videoRef.current.pause()}>Pause</button>
            </div>
        </div>
    )
}
