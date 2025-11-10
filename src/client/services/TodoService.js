export class TodoService {
  constructor() {
    this.tableName = 'x_1521969_task_man_todo_task'
    this.baseHeaders = {
      'Accept': 'application/json',
      'X-UserToken': window.g_ck
    }
  }

  async list(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters)
      searchParams.set('sysparm_display_value', 'all')
      searchParams.set('sysparm_order_by', 'due_date')
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: 'GET',
        headers: this.baseHeaders
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Failed to fetch tasks')
      }
      
      const { result } = await response.json()
      return result || []
    } catch (error) {
      console.error('Error fetching tasks:', error)
      throw error
    }
  }

  async create(data) {
    try {
      // Set created_by to current user if not specified
      if (!data.created_by) {
        data.created_by = window.g_user.userID
      }
      
      const response = await fetch(`/api/now/table/${this.tableName}`, {
        method: 'POST',
        headers: {
          ...this.baseHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Failed to create task')
      }
      
      return await response.json()
    } catch (error) {
      console.error('Error creating task:', error)
      throw error
    }
  }

  async update(sysId, data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: 'PATCH',
        headers: {
          ...this.baseHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Failed to update task')
      }
      
      return await response.json()
    } catch (error) {
      console.error('Error updating task:', error)
      throw error
    }
  }

  async delete(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: 'DELETE',
        headers: this.baseHeaders
      })
      
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Failed to delete task')
      }
      
      return true
    } catch (error) {
      console.error('Error deleting task:', error)
      throw error
    }
  }

  async getByStatus(status) {
    return this.list({ sysparm_query: `status=${status}` })
  }

  async getByPriority(priority) {
    return this.list({ sysparm_query: `priority=${priority}` })
  }
}