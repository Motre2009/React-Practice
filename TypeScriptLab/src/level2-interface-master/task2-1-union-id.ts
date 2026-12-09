type ID = string | number

function getUserById(id: ID): void {
  if (typeof id === 'number') {
    console.log('Number ID:', id)
  } else {
    console.log(id.toUpperCase())
  }
}

getUserById(123)
getUserById('uuid-123')
