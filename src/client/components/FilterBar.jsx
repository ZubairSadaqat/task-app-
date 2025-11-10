import React from 'react'
import './FilterBar.css'

export default function FilterBar({ filters, onFilterChange }) {
  const handleSearchChange = (e) => {
    onFilterChange({ search: e.target.value })
  }

  const handleStatusChange = (e) => {
    onFilterChange({ status: e.target.value })
  }

  const handlePriorityChange = (e) => {
    onFilterChange({ priority: e.target.value })
  }

  const clearFilters = () => {
    onFilterChange({
      search: '',
      status: 'all',
      priority: 'all'
    })
  }

  const hasActiveFilters = filters.search || filters.status !== 'all' || filters.priority !== 'all'

  return (
    <div className="filter-bar">
      <div className="filter-section">
        <h4>Filter & Search</h4>
        <div className="filter-controls">
          <div className="search-group">
            <input
              type="text"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="status-filter">Status:</label>
            <select
              id="status-filter"
              value={filters.status}
              onChange={handleStatusChange}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label htmlFor="priority-filter">Priority:</label>
            <select
              id="priority-filter"
              value={filters.priority}
              onChange={handlePriorityChange}
              className="filter-select"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="btn btn-secondary btn-small clear-filters"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  )
}