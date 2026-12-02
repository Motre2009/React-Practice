import AutoFocusForm from './level1-observer/AutoFocusForm'
import PageTitleCounter from './level1-observer/PageTitleCounter'
import SilentCounter from './level1-observer/SilentCounter'
import VideoPlayer from './level2-operator/VideoPlayer'
import ColorDetector from './level2-operator/ColorDetector'
import PrevValueCounter from './level2-operator/PrevValueCounter'
import AutoScrollChat from './level3-ui-engineer/AutoScrollChat'
import TimerToggle from './level3-ui-engineer/TimerToggle'
import ClickOutsideModal from './level3-ui-engineer/ClickOutsideModal'

function App() {
    return (
        <>
            <h2>Рівень 1: Спостерігач</h2>
            <AutoFocusForm />
            <PageTitleCounter />
            <SilentCounter />

            <h2>Рівень 2: Оператор</h2>
            <VideoPlayer />
            <ColorDetector />
            <PrevValueCounter />

            <h2>Рівень 3: Інженер інтерфейсів</h2>
            <AutoScrollChat />
            <TimerToggle />
            <ClickOutsideModal />
        </>
    )
}

export default App
