import React, { useState } from 'react'
import './TaskItem.css'

export default function TaskItem({ 
  task, 
  isEditing, 
  onEdit, 
  onEditCancel, 
  onEditSave, 
  onDelete, 
  onStatusToggle 
}) {
  const [editData, setEditData] = useState({})
  const [saving, setSaving] = useState(false)

  // Extract field values safely
  const taskName = typeof task.task_name === 'object' ? task.task_name.display_value : task.task_name
  const description = typeof task.description === 'object' ? task.description.display_value : task.description
  const priority = typeof task.priority === 'object' ? task.priority.value : task.priority
  const status = typeof task.status === 'object' ? task.status.value : task.status
  const dueDate = typeof task.due_date === 'object' ? task.due_date.display_value : task.due_date
  const createdBy = typeof task.created_by === 'object' ? task.created_by.display_value : task.created_by

  const handleEditStart = () => {
    setEditData({
      task_name: taskName || '',
      description: description || '',
      priority: priority || 'medium',
      status: status || 'pending',
      due_date: dueDate ? formatDateTimeForInput(dueDate) : ''
    })
    onEdit(task)
  }

  const handleEditSave = async () => {
    try {
      setSaving(true)
      await onEditSave(editData)
    } catch (error) {
      alert(`Failed to update task: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditData(prev => ({ ...prev, [name]: value }))
  }

  const formatDateTimeForInput = (dateString) => {
    if (!dateString) return ''
    try {
      const date = new Date(dateString)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${year}-${month}-${day}T${hours}:${minutes}`
    } catch {
      return ''
    }
  }

  const formatDisplayDate = (dateString) => {
    if (!dateString) return 'No due date'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  const isOverdue = () => {
    if (!dueDate || status === 'completed') return false
    return new Date(dueDate) < new Date()
  }

  const getPriorityClass = () => {
    return `priority-${priority}`
  }

  const getStatusClass = () => {
    return `status-${status}`
  }

  if (isEditing) {
    return (
      <div className="task-item task-item-editing">
        <div className="edit-form">
          <div className="form-group">
            <input
              type="text"
              name="task_name"
              value={editData.task_name}
              onChange={handleChange}
              placeholder="Task name"
              required
            />
          </div>
          
          <div className="form-group">
            <textarea
              name="description"
              value={editData.description}
              onChange={handleChange}
              placeholder="Description"
              rows={2}
            />
          </div>
          
          <div className="form-row">
            <select
              name="status"
              value={editData.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            
            <select
              name="priority"
              value={editData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            
            <input
              type="datetime-local"
              name="due_date"
              value={editData.due_date}
              onChange={handleChange}
            />
          </div>
          
          <div className="edit-actions">
            <button 
              onClick={onEditCancel}
              className="btn btn-secondary btn-small"
              disabled={saving}
            >
              Cancel
            </button>
            <button 
              onClick={handleEditSave}
              className="btn btn-primary btn-small"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`task-item ${getStatusClass()} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <h4 className="task-title">{taskName || 'Untitled Task'}</h4>
          <div className="task-badges">
            <span className={`priority-badge ${getPriorityClass()}`}>
              {priority?.toUpperCase() || 'MEDIUM'}
            </span>
            <span className={`status-badge ${getStatusClass()}`}>
              {status === 'in_progress' ? 'IN PROGRESS' : status?.toUpperCase() || 'PENDING'}
            </span>
          </div>
        </div>
        
        {description && (
          <p className="task-description">{description}</p>
        )}
        
        <div className="task-meta">
          <div className="task-dates">
            <span className={`due-date ${isOverdue() ? 'overdue' : ''}`}>
              📅 Due: {formatDisplayDate(dueDate)}
            </span>
          </div>
          
          {createdBy && (
            <div className="task-creator">
              👤 Created by: {createdBy}
            </div>
          )}
        </div>
      </div>
      
      <div className="task-actions">
        <button
          onClick={() => onStatusToggle(task)}
          className={`btn btn-small ${status === 'completed' ? 'btn-warning' : 'btn-success'}`}
          title={status === 'completed' ? 'Mark as Pending' : 'Mark as Complete'}
        >
          {status === 'completed' ? '↩️' : '✅'}
        </button>
        
        <button
          onClick={handleEditStart}
          className="btn btn-small btn-secondary"
          title="Edit Task"
        >
          ✏️
        </button>
        
        <button
          onClick={() => onDelete(task)}
          className="btn btn-small btn-danger"
          title="Delete Task"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}