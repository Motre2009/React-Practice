import { Link, Outlet } from 'react-router-dom'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          CraftShop
        </Link>
        <nav className={styles.nav}>
          <Link to="/">Головна</Link>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>Ручна робота з теплом · CraftShop</p>
      </footer>
    </div>
  )
}

export default Layout
