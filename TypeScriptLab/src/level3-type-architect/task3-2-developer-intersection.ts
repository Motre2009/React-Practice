interface Person {
  name: string
}

interface Employee {
  salary: number
  department: string
}

type Developer = Person & Employee & {
  skills: string[]
}

const developer: Developer = {
  name: 'Олена',
  salary: 50000,
  department: 'Розробка',
  skills: ['TypeScript', 'React', 'Node.js'],
}

console.log(developer)
