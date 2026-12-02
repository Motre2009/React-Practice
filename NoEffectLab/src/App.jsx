import styles from './App.module.css'
import SumCalculator from './level1-derived/SumCalculator'
import FilteredList from './level1-derived/FilteredList'
import FullName from './level1-derived/FullName'
import SubmitForm from './level2-events/SubmitForm'
import PurchaseAlert from './level2-events/PurchaseAlert'
import ProfileSwitcher from './level3-reset/ProfileSwitcher'
import PriceCalculator from './level3-reset/PriceCalculator'

function App() {
    return (
        <main className={styles.page}>
            <section className={`${styles.level} ${styles.level1}`}>
                <h2 className={styles.title}>Рівень 1: Похідний стан</h2>
                <div className={styles.grid}>
                    <SumCalculator />
                    <FilteredList />
                    <FullName />
                </div>
            </section>

            <section className={`${styles.level} ${styles.level2}`}>
                <h2 className={styles.title}>Рівень 2: Події та обробники</h2>
                <div className={styles.grid}>
                    <SubmitForm />
                    <PurchaseAlert />
                </div>
            </section>

            <section className={`${styles.level} ${styles.level3}`}>
                <h2 className={styles.title}>Рівень 3: Скидання стану</h2>
                <div className={styles.grid}>
                    <ProfileSwitcher />
                    <PriceCalculator />
                </div>
            </section>
        </main>
    )
}

export default App
