import React, { useState } from 'react'
import './TaskForm.css'

export default function TaskForm({ service, onTaskCreated, onCancel }) {
  const [formData, setFormData] = useState({
    task_name: '',
    description: '',
    due_date: '',
    priority: 'medium',
    status: 'pending'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.task_name.trim()) {
      setError('Task name is required')
      return
    }

    try {
      setLoading(true)
      setError('')
      
      // Format the data for ServiceNow
      const taskData = {
        task_name: formData.task_name.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        status: formData.status
      }
      
      // Add due date if provided
      if (formData.due_date) {
        taskData.due_date = formData.due_date
      }
      
      await service.create(taskData)
      
      // Reset form
      setFormData({
        task_name: '',
        description: '',
        due_date: '',
        priority: 'medium',
        status: 'pending'
      })
      
      onTaskCreated()
    } catch (err) {
      setError(`Failed to create task: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const formatDateTimeForInput = () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day}T${hours}:${minutes}`
  }

  return (
    <div className="task-form">
      <h3>Create New Task</h3>
      
      {error && (
        <div className="form-error">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="task_name">Task Name *</label>
          <input
            type="text"
            id="task_name"
            name="task_name"
            value={formData.task_name}
            onChange={handleChange}
            required
            maxLength={200}
            placeholder="Enter task name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            maxLength={1000}
            rows={3}
            placeholder="Enter task description (optional)"
            disabled={loading}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="due_date">Due Date</label>
            <input
              type="datetime-local"
              id="due_date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              min={formatDateTimeForInput()}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}