import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppDispatch } from '@/app/hooks'
import { updateContact, type Contact } from './contactsSlice'

interface EditContactDialogProps {
  contact: Contact
  open: boolean
  onOpenChange: (open: boolean) => void
}

function EditContactDialog({
  contact,
  open,
  onOpenChange,
}: EditContactDialogProps) {
  const dispatch = useAppDispatch()
  const [name, setName] = useState(contact.name)
  const [phone, setPhone] = useState(contact.phone)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    dispatch(
      updateContact({
        id: contact.id,
        changes: {
          name: name.trim(),
          phone: phone.trim(),
        },
      }),
    )
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Редагувати контакт</DialogTitle>
          <DialogDescription>
            Оновіть дані контакту та збережіть зміни.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="edit-contact-name">Ім'я</Label>
            <Input
              id="edit-contact-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-contact-phone">Телефон</Label>
            <Input
              id="edit-contact-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Скасувати
            </Button>
            <Button type="submit">Зберегти</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditContactDialog
