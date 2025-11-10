import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import todoApp from '../../client/index.html'

export const todo_app_page = UiPage({
  $id: Now.ID['todo-app-page'],
  endpoint: 'x_1521969_task_man_todo_app.do',
  description: 'Dynamic To-Do List Application with React',
  category: 'general',
  html: todoApp,
  direct: true
})