import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import styles from './ProductForm.module.css'

const schema = yup
  .object({
    name: yup.string().required('Введіть назву').min(3, 'Мінімум 3 літери'),
    price: yup
      .number()
      .transform((value) => (Number.isNaN(value) ? undefined : value))
      .typeError('Ціна має бути числом')
      .positive('Ціна має бути додатною')
      .required('Вкажіть ціну'),
    category: yup.string().required('Оберіть категорію'),
    description: yup.string().max(200, 'Забагато тексту'),
    inStock: yup.boolean(),
  })
  .required()

const emptyValues = {
  name: '',
  price: '',
  category: '',
  description: '',
  inStock: false,
}

function ProductForm({ product, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        price: product.price,
        category: product.category,
        description: product.description || '',
        inStock: product.inStock,
      })
    } else {
      reset(emptyValues)
    }
  }, [product, reset])

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        {product ? 'Редагування товару' : 'Новий товар'}
      </h2>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">
            Назва
          </label>
          <input id="name" className={styles.input} type="text" {...register('name')} />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="price">
            Ціна
          </label>
          <input
            id="price"
            className={styles.input}
            type="number"
            step="any"
            {...register('price', { valueAsNumber: true })}
          />
          {errors.price && <p className={styles.error}>{errors.price.message}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">
            Категорія
          </label>
          <select id="category" className={styles.input} {...register('category')}>
            <option value="">Оберіть категорію</option>
            <option value="electronics">electronics</option>
            <option value="clothes">clothes</option>
            <option value="books">books</option>
          </select>
          {errors.category && (
            <p className={styles.error}>{errors.category.message}</p>
          )}
        </div>

        <div className={styles.checkbox}>
          <input id="inStock" type="checkbox" {...register('inStock')} />
          <label htmlFor="inStock">В наявності</label>
        </div>

        <div className={`${styles.field} ${styles.full}`}>
          <label className={styles.label} htmlFor="description">
            Опис
          </label>
          <textarea
            id="description"
            className={styles.input}
            rows="3"
            {...register('description')}
          />
          {errors.description && (
            <p className={styles.error}>{errors.description.message}</p>
          )}
        </div>

        <div className={styles.actions}>
          <button className={styles.submit} type="submit" disabled={isSubmitting}>
            {product ? 'Оновити' : 'Створити'}
          </button>
          <button className={styles.cancel} type="button" onClick={onCancel}>
            Скасувати
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProductForm
