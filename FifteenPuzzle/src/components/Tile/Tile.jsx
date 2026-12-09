import styles from './Tile.module.css'

function Tile({ value, onClick, disabled }) {
  return (
    <button
      type="button"
      className={styles.tile}
      onClick={onClick}
      disabled={disabled}
    >
      {value}
    </button>
  )
}

export default Tile
