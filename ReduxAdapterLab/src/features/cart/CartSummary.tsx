import { Minus, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartItems,
  selectCartTotal,
} from './cartSlice'

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
})

function CartSummary() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const { total, count } = useAppSelector(selectCartTotal)

  if (items.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        Кошик порожній. Додайте товар зі списку товарів.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Позицій: {items.length}.
          </p>
          <Badge variant="secondary">{count} од.</Badge>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearCart())}
        >
          Очистити кошик
        </Button>
      </div>

      <ScrollArea className="h-[300px] pr-3">
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="rounded-lg border p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {priceFormatter.format(item.price)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Прибрати ${item.name} з кошика`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Зменшити кількість"
                    disabled={item.quantity <= 1}
                    onClick={() => dispatch(decrementQuantity(item.id))}
                  >
                    <Minus className="size-4" />
                  </Button>
                  <span className="min-w-6 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Збільшити кількість"
                    onClick={() => dispatch(incrementQuantity(item.id))}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
                <span className="text-sm font-semibold">
                  {priceFormatter.format(item.price * item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <Card className="gap-0 rounded-lg border-l-[3px] border-l-primary py-0 shadow-none">
        <CardContent className="flex items-center justify-between px-4 py-3">
          <span className="font-medium">Разом</span>
          <span className="text-lg font-semibold text-primary">
            {priceFormatter.format(total)}
          </span>
        </CardContent>
      </Card>
    </div>
  )
}

export default CartSummary
