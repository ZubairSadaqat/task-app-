import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample tasks to demonstrate the application
export const sampleTask1 = Record({
  $id: Now.ID['sample-task-1'],
  table: 'x_1521969_task_man_todo_task',
  data: {
    task_name: 'Setup ServiceNow Development Environment',
    description: 'Install ServiceNow SDK and configure development workspace for building applications',
    priority: 'high',
    status: 'completed',
    due_date: '2024-12-30 17:00:00',
    created_by: '' // Will be set automatically by the service
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const sampleTask2 = Record({
  $id: Now.ID['sample-task-2'],
  table: 'x_1521969_task_man_todo_task',
  data: {
    task_name: 'Create Dynamic To-Do Application',
    description: 'Build a modern, responsive to-do application with React and ServiceNow Fluent API',
    priority: 'high',
    status: 'in_progress',
    due_date: '2025-01-15 16:00:00',
    created_by: ''
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const sampleTask3 = Record({
  $id: Now.ID['sample-task-3'],
  table: 'x_1521969_task_man_todo_task',
  data: {
    task_name: 'Review Application Performance',
    description: 'Test the application across different devices and browsers, optimize for mobile',
    priority: 'medium',
    status: 'pending',
    due_date: '2025-01-20 14:00:00',
    created_by: ''
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const sampleTask4 = Record({
  $id: Now.ID['sample-task-4'],
  table: 'x_1521969_task_man_todo_task',
  data: {
    task_name: 'Write User Documentation',
    description: 'Create comprehensive user guides and API documentation for the to-do application',
    priority: 'low',
    status: 'pending',
    due_date: '2025-01-25 12:00:00',
    created_by: ''
  },
  $meta: {
    installMethod: 'demo'
  }
})

export const sampleTask5 = Record({
  $id: Now.ID['sample-task-5'],
  table: 'x_1521969_task_man_todo_task',
  data: {
    task_name: 'Deploy to Production',
    description: 'Deploy the completed to-do application to the production ServiceNow instance',
    priority: 'medium',
    status: 'pending',
    due_date: '2025-02-01 10:00:00',
    created_by: ''
  },
  $meta: {
    installMethod: 'demo'
  }
})