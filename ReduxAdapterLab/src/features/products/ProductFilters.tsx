import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  productCategories,
  selectOnlyInStock,
  selectProductCategory,
  setOnlyInStock,
  setProductCategory,
  type ProductCategory,
} from './productsSlice'

function ProductFilters() {
  const dispatch = useAppDispatch()
  const category = useAppSelector(selectProductCategory)
  const onlyInStock = useAppSelector(selectOnlyInStock)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor="product-category">Категорія</Label>
        <Select
          value={category}
          onValueChange={(value) =>
            dispatch(setProductCategory(value as ProductCategory | 'all'))
          }
        >
          <SelectTrigger id="product-category" className="w-full">
            <SelectValue placeholder="Усі категорії" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Усі категорії</SelectItem>
            {productCategories.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
        <div>
          <Label htmlFor="only-in-stock">Лише в наявності</Label>
          <p className="text-sm text-muted-foreground">Приховати відсутні</p>
        </div>
        <Switch
          id="only-in-stock"
          checked={onlyInStock}
          onCheckedChange={(checked) => dispatch(setOnlyInStock(checked))}
        />
      </div>
    </div>
  )
}

export default ProductFilters
