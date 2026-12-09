import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import ContactForm from '@/features/contacts/ContactForm'
import ContactList from '@/features/contacts/ContactList'
import ProductFilters from '@/features/products/ProductFilters'
import ProductsTable from '@/features/products/ProductsTable'
import CartSummary from '@/features/cart/CartSummary'
import TaskList from '@/features/tasks/TaskList'

function App() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 space-y-2">
          <p className="text-sm font-medium text-primary">Робочий простір</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Контакти, товари та завдання
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Керуйте контактами, добирайте товари до кошика та розподіляйте
            завдання між учасниками команди.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-lg border-l-[3px] border-l-primary">
            <CardHeader>
              <CardTitle>Контакти</CardTitle>
              <CardDescription>
                Додавайте людей, редагуйте дані та видаляйте вибрані записи.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <ContactForm />
              <ContactList />
            </CardContent>
          </Card>

          <Card className="rounded-lg border-l-[3px] border-l-primary">
            <CardHeader>
              <CardTitle>Кошик</CardTitle>
              <CardDescription>
                Перевіряйте вибрані товари, кількість і загальну суму.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CartSummary />
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 space-y-6">
          <Card className="rounded-lg border-l-[3px] border-l-primary">
            <CardHeader>
              <CardTitle>Товари</CardTitle>
              <CardDescription>
                Фільтруйте каталог за категорією та наявністю, сортуйте за
                назвою або ціною.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <ProductFilters />
              <ProductsTable />
            </CardContent>
          </Card>

          <Card className="rounded-lg border-l-[3px] border-l-primary">
            <CardHeader>
              <CardTitle>Завдання</CardTitle>
              <CardDescription>
                Відмічайте виконане та одразу змінюйте виконавця кожного
                завдання.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TaskList />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default App
