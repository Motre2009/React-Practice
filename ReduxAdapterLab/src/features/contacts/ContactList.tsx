import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import EditContactDialog from './EditContactDialog'
import {
  removeContacts,
  selectAllContacts,
  type Contact,
} from './contactsSlice'

function ContactList() {
  const dispatch = useAppDispatch()
  const contacts = useAppSelector(selectAllContacts)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  const toggleSelection = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id],
    )
  }

  const handleRemoveSelected = () => {
    dispatch(removeContacts(selectedIds))
    setSelectedIds([])
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Усього контактів: {contacts.length}. Вибрано: {selectedIds.length}.
        </p>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          disabled={selectedIds.length === 0}
          onClick={handleRemoveSelected}
        >
          <Trash2 className="size-4" />
          Видалити вибрані
        </Button>
      </div>

      {contacts.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          Ще немає контактів. Додайте перший запис у формі вище.
        </p>
      ) : (
        <ScrollArea className="h-[360px] pr-3">
          <div className="space-y-3">
            {contacts.map((contact) => (
              <Card
                key={contact.id}
                className="cursor-pointer gap-0 rounded-lg border-l-[3px] border-l-primary py-0 shadow-none"
                onClick={() => setEditingContact(contact)}
              >
                <CardContent className="flex items-start gap-3 px-4 py-3">
                  <Checkbox
                    id={`contact-${contact.id}`}
                    checked={selectedIds.includes(contact.id)}
                    aria-label={`Вибрати контакт ${contact.name}`}
                    onClick={(event) => event.stopPropagation()}
                    onCheckedChange={() => toggleSelection(contact.id)}
                    className="mt-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {contact.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {contact.phone}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}

      {editingContact && (
        <EditContactDialog
          contact={editingContact}
          open
          onOpenChange={(open) => {
            if (!open) {
              setEditingContact(null)
            }
          }}
        />
      )}
    </div>
  )
}

export default ContactList
