import '@servicenow/sdk/global'
import { 
  Table, 
  StringColumn, 
  DateTimeColumn, 
  ChoiceColumn, 
  ReferenceColumn 
} from '@servicenow/sdk/core'

// Create the main To-Do task table with all required fields
export const x_1521969_task_man_todo_task = Table({
  name: 'x_1521969_task_man_todo_task',
  label: 'To-Do Task',
  schema: {
    task_name: StringColumn({
      label: 'Task Name',
      maxLength: 200,
      mandatory: true
    }),
    description: StringColumn({
      label: 'Description',
      maxLength: 1000
    }),
    due_date: DateTimeColumn({
      label: 'Due Date'
    }),
    priority: ChoiceColumn({
      label: 'Priority',
      choices: {
        high: { label: 'High', sequence: 0 },
        medium: { label: 'Medium', sequence: 1 },
        low: { label: 'Low', sequence: 2 }
      },
      default: 'medium',
      dropdown: 'dropdown_with_none'
    }),
    status: ChoiceColumn({
      label: 'Status',
      choices: {
        pending: { label: 'Pending', sequence: 0 },
        in_progress: { label: 'In Progress', sequence: 1 },
        completed: { label: 'Completed', sequence: 2 }
      },
      default: 'pending',
      dropdown: 'dropdown_with_none'
    }),
    created_by: ReferenceColumn({
      label: 'Created By',
      referenceTable: 'sys_user',
      mandatory: true
    })
  },
  display: 'task_name',
  accessible_from: 'public',
  allow_web_service_access: true,
  actions: ['create', 'read', 'update', 'delete']
})