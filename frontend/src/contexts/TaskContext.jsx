import { createContext, useContext, useState } from 'react'
import axios from 'axios'

const TaskContext = createContext()

export const useTasks = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider')
  }
  return context
}

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [statistics, setStatistics] = useState({})
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    date_from: '',
    date_to: ''
  })

  const fetchTasks = async (customFilters = {}) => {
    setLoading(true)
    try {
      const params = { ...filters, ...customFilters }
      // Remove empty parameters to avoid API issues
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === null || params[key] === undefined) {
          delete params[key]
        }
      })
      const response = await axios.get('/api/tasks', { params })
      setTasks(response.data.data.tasks)
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStatistics = async () => {
    try {
      const response = await axios.get('/api/tasks/statistics')
      setStatistics(response.data.data.statistics)
    } catch (error) {
      console.error('Failed to fetch statistics:', error)
    }
  }

  const createTask = async (taskData) => {
    try {
      const response = await axios.post('/api/tasks', taskData)
      setTasks(prev => [...prev, response.data.data.task])
      fetchStatistics()
      return { success: true, task: response.data.data.task }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to create task',
        errors: error.response?.data?.errors
      }
    }
  }

  const updateTask = async (id, taskData) => {
    try {
      const response = await axios.put(`/api/tasks/${id}`, taskData)
      setTasks(prev => prev.map(task => 
        task.id === id ? response.data.data.task : task
      ))
      fetchStatistics()
      return { success: true, task: response.data.data.task }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to update task',
        errors: error.response?.data?.errors
      }
    }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`)
      setTasks(prev => prev.filter(task => task.id !== id))
      fetchStatistics()
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to delete task'
      }
    }
  }

  const toggleTaskCompletion = async (id) => {
    try {
      const response = await axios.post(`/api/tasks/${id}/toggle-completion`)
      setTasks(prev => prev.map(task => 
        task.id === id ? response.data.data.task : task
      ))
      fetchStatistics()
      return { success: true, task: response.data.data.task }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to toggle task completion'
      }
    }
  }

  const searchUsers = async (query) => {
    try {
      const response = await axios.get('/api/users/search', {
        params: { q: query }
      })
      return response.data.data.users
    } catch (error) {
      console.error('Failed to search users:', error)
      return []
    }
  }

  const applyFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    fetchTasks(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = { status: '', priority: '', date_from: '', date_to: '' }
    setFilters(clearedFilters)
    fetchTasks(clearedFilters)
  }

  const value = {
    tasks,
    statistics,
    loading,
    filters,
    fetchTasks,
    fetchStatistics,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    searchUsers,
    applyFilters,
    clearFilters
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}
