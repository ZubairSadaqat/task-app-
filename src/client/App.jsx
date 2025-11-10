import React, { useState, useEffect, useMemo } from 'react'
import { TodoService } from './services/TodoService.js'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import FilterBar from './components/FilterBar.jsx'
import './App.css'

export default function App() {
  const todoService = useMemo(() => new TodoService(), [])
  const [tasks, setTasks] = useState([])
  const [filteredTasks, setFilteredTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: ''
  })
  const [showForm, setShowForm] = useState(false)

  // Load tasks on component mount
  useEffect(() => {
    loadTasks()
  }, [])

  // Apply filters when tasks or filters change
  useEffect(() => {
    applyFilters()
  }, [tasks, filters])

  const loadTasks = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await todoService.list()
      setTasks(data)
    } catch (err) {
      setError(`Failed to load tasks: ${err.message}`)
      console.error('Load tasks error:', err)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = tasks

    // Filter by status
    if (filters.status !== 'all') {
      filtered = filtered.filter(task => {
        const status = typeof task.status === 'object' ? task.status.value : task.status
        return status === filters.status
      })
    }

    // Filter by priority
    if (filters.priority !== 'all') {
      filtered = filtered.filter(task => {
        const priority = typeof task.priority === 'object' ? task.priority.value : task.priority
        return priority === filters.priority
      })
    }

    // Filter by search term
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(task => {
        const taskName = typeof task.task_name === 'object' ? task.task_name.display_value : task.task_name
        const description = typeof task.description === 'object' ? task.description.display_value : task.description
        return (taskName && taskName.toLowerCase().includes(searchTerm)) ||
               (description && description.toLowerCase().includes(searchTerm))
      })
    }

    setFilteredTasks(filtered)
  }

  const handleTaskCreated = () => {
    setShowForm(false)
    loadTasks()
  }

  const handleTaskUpdated = () => {
    loadTasks()
  }

  const handleTaskDeleted = () => {
    loadTasks()
  }

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading">Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dynamic To-Do List Manager</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Add New Task'}
        </button>
      </header>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError('')} className="error-close">×</button>
        </div>
      )}

      {showForm && (
        <div className="form-section">
          <TaskForm 
            service={todoService}
            onTaskCreated={handleTaskCreated}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <FilterBar 
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <div className="task-summary">
        <span>Showing {filteredTasks.length} of {tasks.length} tasks</span>
      </div>

      <TaskList 
        tasks={filteredTasks}
        service={todoService}
        onTaskUpdated={handleTaskUpdated}
        onTaskDeleted={handleTaskDeleted}
      />
    </div>
  )
}