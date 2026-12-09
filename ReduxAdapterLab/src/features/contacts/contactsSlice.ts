import {
  createEntityAdapter,
  createSlice,
  type EntityState,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { RootState } from '@/app/store'

export interface Contact {
  id: string
  name: string
  phone: string
}

type ContactsState = EntityState<Contact, string>

const contactsAdapter = createEntityAdapter<Contact>({
  sortComparer: (a, b) => a.name.localeCompare(b.name, 'uk'),
})

const initialState: ContactsState = contactsAdapter.getInitialState()

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      contactsAdapter.addOne(state, action.payload)
    },
    removeContacts: (state, action: PayloadAction<string[]>) => {
      contactsAdapter.removeMany(state, action.payload)
    },
    updateContact: (
      state,
      action: PayloadAction<{
        id: string
        changes: Partial<Omit<Contact, 'id'>>
      }>,
    ) => {
      contactsAdapter.updateOne(state, action.payload)
    },
  },
})

export const { addContact, removeContacts, updateContact } =
  contactsSlice.actions

export const contactsAdapterSelectors = contactsAdapter.getSelectors(
  (state: RootState) => state.contacts,
)

export const selectAllContacts = contactsAdapterSelectors.selectAll
export const selectContactById = contactsAdapterSelectors.selectById

export default contactsSlice.reducer
