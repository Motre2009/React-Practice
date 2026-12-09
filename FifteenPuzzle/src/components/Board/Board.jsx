import Tile from '../Tile/Tile'
import { BLANK } from '../../utils/puzzle'
import styles from './Board.module.css'

function Board({ board, onTileClick, disabled }) {
  return (
    <div className={styles.board}>
      {board.map((value, index) => {
        if (value === BLANK) {
          return <div key={index} className={styles.blank} />
        }
        return (
          <Tile
            key={index}
            value={value}
            disabled={disabled}
            onClick={() => onTileClick(index)}
          />
        )
      })}
    </div>
  )
}

export default Board
