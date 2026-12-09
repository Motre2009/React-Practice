import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppDispatch } from '@/app/hooks'
import { addContact } from './contactsSlice'

function ContactForm() {
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(
      addContact({
        id: crypto.randomUUID(),
        name: name.trim(),
        phone: phone.trim(),
      }),
    )
    setName('')
    setPhone('')
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Ім'я</Label>
          <Input
            id="contact-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Наприклад, Анна Петренко"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-phone">Телефон</Label>
          <Input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+380 50 000 00 00"
            required
          />
        </div>
      </div>
      <Button type="submit" className="w-full sm:w-fit">
        Додати контакт
      </Button>
    </form>
  )
}

export default ContactForm
