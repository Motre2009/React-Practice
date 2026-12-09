import { useEffect, useRef, useState } from 'react'
import Board from './components/Board/Board'
import Controls from './components/Controls/Controls'
import Stats from './components/Stats/Stats'
import Timer from './components/Timer/Timer'
import {
  canMove,
  createSolvedBoard,
  getBlankIndex,
  isSolved,
  moveTile,
  shuffleBoard,
  undoMove,
} from './utils/puzzle'
import { formatTime } from './utils/format'
import styles from './App.module.css'

const emptyStats = {
  games: 0,
  solved: 0,
  autoSolved: 0,
  shortest: null,
  longest: null,
  totalTime: 0,
  wins: 0,
  losses: 0,
}

function App() {
  const [initialGame] = useState(() => shuffleBoard())
  const [board, setBoard] = useState(initialGame.board)
  const [history, setHistory] = useState(initialGame.history)
  const [status, setStatus] = useState('idle')
  const [timedMode, setTimedMode] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [remaining, setRemaining] = useState(0)
  const [timeLimit, setTimeLimit] = useState(0)
  const [finalTime, setFinalTime] = useState(null)
  const [stats, setStats] = useState(emptyStats)
  const autoMovesRef = useRef([])
  const remainingRef = useRef(0)
  const elapsedRef = useRef(0)

  const isAutoSolving = status === 'auto'
  const locked = status === 'won' || status === 'lost' || isAutoSolving

  useEffect(() => {
    if (status !== 'playing' && status !== 'auto') return
    const interval = setInterval(() => {
      elapsedRef.current += 1
      setElapsed(elapsedRef.current)
      if (!timedMode || status === 'auto') return
      remainingRef.current = Math.max(0, remainingRef.current - 1)
      setRemaining(remainingRef.current)
      if (remainingRef.current === 0) {
        clearInterval(interval)
        setStatus('lost')
        setStats((prev) => ({
          ...prev,
          games: prev.games + 1,
          losses: prev.losses + 1,
        }))
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [status, timedMode])

  useEffect(() => {
    if (status !== 'auto') return
    const moves = autoMovesRef.current
    let index = 0
    const interval = setInterval(() => {
      if (index >= moves.length) {
        clearInterval(interval)
        setBoard(createSolvedBoard())
        setHistory([])
        setFinalTime(elapsedRef.current)
        setStats((prev) => ({
          ...prev,
          games: prev.games + 1,
          autoSolved: prev.autoSolved + 1,
        }))
        setStatus('won')
        return
      }
      const blankBefore = moves[index]
      setBoard((current) => undoMove(current, blankBefore))
      index += 1
    }, 120)
    return () => clearInterval(interval)
  }, [status])

  const startNewGame = () => {
    const shuffled = shuffleBoard()
    setBoard(shuffled.board)
    setHistory(shuffled.history)
    setStatus('idle')
    setTimedMode(false)
    setElapsed(0)
    setRemaining(0)
    remainingRef.current = 0
    elapsedRef.current = 0
    setTimeLimit(0)
    setFinalTime(null)
  }

  const startTimedGame = (seconds) => {
    const shuffled = shuffleBoard()
    setBoard(shuffled.board)
    setHistory(shuffled.history)
    setStatus('playing')
    setTimedMode(true)
    setElapsed(0)
    setRemaining(seconds)
    remainingRef.current = seconds
    elapsedRef.current = 0
    setTimeLimit(seconds)
    setFinalTime(null)
  }

  const finishWin = () => {
    const spent = timedMode ? Math.max(0, timeLimit - remaining) : elapsed
    setFinalTime(spent)
    setStatus('won')
    setStats((prev) => ({
      ...prev,
      games: prev.games + 1,
      solved: prev.solved + 1,
      totalTime: prev.totalTime + spent,
      shortest: prev.shortest === null ? spent : Math.min(prev.shortest, spent),
      longest: prev.longest === null ? spent : Math.max(prev.longest, spent),
      wins: timedMode ? prev.wins + 1 : prev.wins,
    }))
  }

  const handleTileClick = (index) => {
    if (locked) return
    if (!canMove(board, index)) return
    const blank = getBlankIndex(board)
    const next = moveTile(board, index)
    setBoard(next)
    setHistory((prev) => [...prev, blank])
    if (status === 'idle') setStatus('playing')
    if (isSolved(next)) finishWin()
  }

  const handleAutoSolve = () => {
    if (locked || history.length === 0) return
    autoMovesRef.current = [...history].reverse()
    setStatus('auto')
  }

  const autoDisabled = locked || history.length === 0

  let message = 'Натисніть на плитку поруч із порожньою клітинкою, щоб почати.'
  if (status === 'playing') {
    message = timedMode
      ? 'Зберіть головоломку до завершення часу.'
      : 'Зберіть числа від 1 до 15 по порядку.'
  } else if (status === 'won') {
    message = `Головоломку зібрано за ${formatTime(finalTime)}.`
  } else if (status === 'lost') {
    message = 'Час вийшов. Натисніть «Нова гра», щоб спробувати ще раз.'
  } else if (status === 'auto') {
    message = 'Триває автоматичне збирання...'
  }

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>П'ятнашки</h1>
      <div className={styles.layout}>
        <Board board={board} onTileClick={handleTileClick} disabled={locked} />
        <div className={styles.side}>
          <p className={styles.message}>{message}</p>
          <Timer
            timedMode={timedMode}
            elapsed={elapsed}
            remaining={remaining}
            timeLimit={timeLimit}
          />
          <Controls
            onNewGame={startNewGame}
            onStartTimed={startTimedGame}
            onAutoSolve={handleAutoSolve}
            autoDisabled={autoDisabled}
          />
          <Stats stats={stats} />
        </div>
      </div>
    </main>
  )
}

export default App
