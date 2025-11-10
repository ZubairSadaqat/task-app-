import React, { useState } from 'react'
import TaskItem from './TaskItem.jsx'
import './TaskList.css'

export default function TaskList({ tasks, service, onTaskUpdated, onTaskDeleted }) {
  const [editingTask, setEditingTask] = useState(null)

  const handleEditStart = (task) => {
    setEditingTask(task)
  }

  const handleEditCancel = () => {
    setEditingTask(null)
  }

  const handleEditSave = async (taskData) => {
    try {
      const sysId = typeof editingTask.sys_id === 'object' ? editingTask.sys_id.value : editingTask.sys_id
      await service.update(sysId, taskData)
      setEditingTask(null)
      onTaskUpdated()
    } catch (error) {
      console.error('Error updating task:', error)
      throw error
    }
  }

  const handleDelete = async (task) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const sysId = typeof task.sys_id === 'object' ? task.sys_id.value : task.sys_id
        await service.delete(sysId)
        onTaskDeleted()
      } catch (error) {
        console.error('Error deleting task:', error)
        alert(`Failed to delete task: ${error.message}`)
      }
    }
  }

  const handleStatusToggle = async (task) => {
    try {
      const currentStatus = typeof task.status === 'object' ? task.status.value : task.status
      const newStatus = currentStatus === 'completed' ? 'pending' : 'completed'
      const sysId = typeof task.sys_id === 'object' ? task.sys_id.value : task.sys_id
      
      await service.update(sysId, { status: newStatus })
      onTaskUpdated()
    } catch (error) {
      console.error('Error toggling task status:', error)
      alert(`Failed to update task: ${error.message}`)
    }
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Create your first task to get started!</p>
        </div>
      </div>
    )
  }

  // Group tasks by status for better organization
  const groupedTasks = tasks.reduce((groups, task) => {
    const status = typeof task.status === 'object' ? task.status.value : task.status
    if (!groups[status]) {
      groups[status] = []
    }
    groups[status].push(task)
    return groups
  }, {})

  const statusOrder = ['pending', 'in_progress', 'completed']
  const statusLabels = {
    pending: 'Pending',
    in_progress: 'In Progress', 
    completed: 'Completed'
  }

  return (
    <div className="task-list">
      {statusOrder.map(status => {
        const statusTasks = groupedTasks[status] || []
        if (statusTasks.length === 0) return null
        
        return (
          <div key={status} className="task-group">
            <div className="task-group-header">
              <h3 className={`status-${status}`}>
                {statusLabels[status]} ({statusTasks.length})
              </h3>
            </div>
            <div className="task-group-content">
              {statusTasks.map(task => {
                const sysId = typeof task.sys_id === 'object' ? task.sys_id.value : task.sys_id
                return (
                  <TaskItem
                    key={sysId}
                    task={task}
                    isEditing={editingTask && (
                      (typeof editingTask.sys_id === 'object' ? editingTask.sys_id.value : editingTask.sys_id) === sysId
                    )}
                    onEdit={handleEditStart}
                    onEditCancel={handleEditCancel}
                    onEditSave={handleEditSave}
                    onDelete={handleDelete}
                    onStatusToggle={handleStatusToggle}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}