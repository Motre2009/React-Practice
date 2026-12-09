import { ChevronDown, ShoppingCart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { addToCart } from '@/features/cart/cartSlice'
import {
  selectSortedProducts,
  setSortBy,
  setSortOrder,
  type Product,
  type ProductSortBy,
  type ProductSortOrder,
} from './productsSlice'

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
})

function ProductsTable() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectSortedProducts)

  const handleAddToCart = (product: Product) => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
      }),
    )
  }

  const handleSort = (sortBy: ProductSortBy, sortOrder: ProductSortOrder) => {
    dispatch(setSortBy(sortBy))
    dispatch(setSortOrder(sortOrder))
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Знайдено товарів: {products.length}.
      </p>

      {products.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          За вибраними умовами товарів не знайдено.
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="-ml-2 h-8"
                    >
                      Товар
                      <ChevronDown className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem onClick={() => handleSort('name', 'asc')}>
                      За зростанням
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleSort('name', 'desc')}>
                      За спаданням
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableHead>
              <TableHead>Категорія</TableHead>
              <TableHead className="text-right">
                <div className="flex justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8"
                      >
                        Ціна
                        <ChevronDown className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => handleSort('price', 'asc')}
                      >
                        За зростанням
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleSort('price', 'desc')}
                      >
                        За спаданням
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableHead>
              <TableHead>Наявність</TableHead>
              <TableHead className="text-right">Дія</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{product.category}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  {priceFormatter.format(product.price)}
                </TableCell>
                <TableCell>
                  <Badge variant={product.inStock ? 'default' : 'outline'}>
                    {product.inStock ? 'В наявності' : 'Немає'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!product.inStock}
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="size-4" />
                    До кошика
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}

export default ProductsTable
