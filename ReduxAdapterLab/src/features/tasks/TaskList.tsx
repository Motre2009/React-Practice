import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { selectAllUsers } from './usersSlice'
import {
  assignTask,
  selectTasksWithUsers,
  toggleTaskCompleted,
  type TaskPriority,
} from './tasksSlice'

const priorityVariants: Record<
  TaskPriority,
  'destructive' | 'secondary' | 'outline'
> = {
  Високий: 'destructive',
  Середній: 'secondary',
  Низький: 'outline',
}

const getInitials = (name: string | undefined) => {
  if (!name) {
    return '?'
  }
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function TaskList() {
  const dispatch = useAppDispatch()
  const tasks = useAppSelector(selectTasksWithUsers)
  const users = useAppSelector(selectAllUsers)

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Усього завдань: {tasks.length}.
      </p>
      <ScrollArea className="max-h-[420px] pr-3">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Готово</TableHead>
              <TableHead>Завдання</TableHead>
              <TableHead>Виконавець</TableHead>
              <TableHead>Термін</TableHead>
              <TableHead>Пріоритет</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox
                    checked={task.completed}
                    aria-label={`Позначити завдання ${task.title}`}
                    onCheckedChange={() =>
                      dispatch(toggleTaskCompleted(task.id))
                    }
                  />
                </TableCell>
                <TableCell>
                  <span
                    className={
                      task.completed
                        ? 'text-muted-foreground line-through'
                        : 'font-medium'
                    }
                  >
                    {task.title}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar size="sm">
                      <AvatarImage
                        src={task.user?.avatarUrl}
                        alt={task.user?.name}
                      />
                      <AvatarFallback className="bg-primary/10 text-xs text-primary">
                        {getInitials(task.user?.name)}
                      </AvatarFallback>
                    </Avatar>
                    <Select
                      value={task.user?.id}
                      onValueChange={(value) =>
                        dispatch(assignTask({ id: task.id, userId: value }))
                      }
                    >
                      <SelectTrigger size="sm" className="w-[170px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
                <TableCell>{task.dueDate}</TableCell>
                <TableCell>
                  <Badge variant={priorityVariants[task.priority]}>
                    {task.priority}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  )
}

export default TaskList
