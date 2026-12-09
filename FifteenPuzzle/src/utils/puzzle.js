export const SIZE = 4
export const BLANK = 0

export function createSolvedBoard() {
  const total = SIZE * SIZE
  return Array.from({ length: total }, (_, index) => {
    return index === total - 1 ? BLANK : index + 1
  })
}

export function getBlankIndex(board) {
  return board.indexOf(BLANK)
}

export function getNeighbors(index) {
  const row = Math.floor(index / SIZE)
  const column = index % SIZE
  const neighbors = []
  if (row > 0) neighbors.push(index - SIZE)
  if (row < SIZE - 1) neighbors.push(index + SIZE)
  if (column > 0) neighbors.push(index - 1)
  if (column < SIZE - 1) neighbors.push(index + 1)
  return neighbors
}

export function canMove(board, index) {
  return getNeighbors(getBlankIndex(board)).includes(index)
}

export function moveTile(board, index) {
  if (!canMove(board, index)) return board
  const blank = getBlankIndex(board)
  const next = board.slice()
  next[blank] = board[index]
  next[index] = BLANK
  return next
}

export function undoMove(board, blankBefore) {
  const blank = getBlankIndex(board)
  const next = board.slice()
  next[blank] = board[blankBefore]
  next[blankBefore] = BLANK
  return next
}

export function isSolved(board) {
  const total = board.length
  return board.every((value, index) => {
    return value === (index === total - 1 ? BLANK : index + 1)
  })
}

export function shuffleBoard() {
  const steps = 150 + Math.floor(Math.random() * 51)
  let board = createSolvedBoard()
  const history = []
  let previousBlank = -1

  for (let step = 0; step < steps; step += 1) {
    const blank = getBlankIndex(board)
    let candidates = getNeighbors(blank)
    if (previousBlank !== -1) {
      const withoutPrevious = candidates.filter((index) => index !== previousBlank)
      if (withoutPrevious.length > 0) candidates = withoutPrevious
    }
    const pick = candidates[Math.floor(Math.random() * candidates.length)]
    history.push(blank)
    board = moveTile(board, pick)
    previousBlank = blank
  }

  return { board, history }
}
