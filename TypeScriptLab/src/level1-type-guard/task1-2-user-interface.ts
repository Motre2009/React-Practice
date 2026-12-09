interface User {
  username: string
  age: number
  isActive: boolean
  email?: string
}

const admin: User = {
  username: 'admin',
  age: 30,
  isActive: true,
  email: 'admin@example.com',
}

console.log(admin)
