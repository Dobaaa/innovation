import { useState, useEffect } from 'react'
import { useTasks } from '../contexts/TaskContext'
import Modal from 'react-bootstrap/Modal'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Alert from 'react-bootstrap/Alert'
import { format } from 'date-fns'

const TaskForm = ({ task, onClose }) => {
  const { createTask, updateTask, searchUsers } = useTasks()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    due_date: '',
    priority: 'medium',
    assignee_email: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [users, setUsers] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        due_date: task.due_date || '',
        priority: task.priority || 'medium',
        assignee_email: task.assignee?.email || ''
      })
    } else {
      // Set default due date to tomorrow for new tasks
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)
      setFormData(prev => ({
        ...prev,
        due_date: format(tomorrow, 'yyyy-MM-dd')
      }))
    }
  }, [task])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
    setErrors({})
  }

  const handleAssigneeSearch = async (e) => {
    const query = e.target.value
    setFormData({ ...formData, assignee_email: query })
    
    if (query.length >= 2) {
      setSearchLoading(true)
      try {
        const searchResults = await searchUsers(query)
        setUsers(searchResults)
      } catch (error) {
        console.error('Search failed:', error)
      } finally {
        setSearchLoading(false)
      }
    } else {
      setUsers([])
    }
  }

  const handleAssigneeSelect = (user) => {
    setFormData({ ...formData, assignee_email: user.email })
    setUsers([])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setErrors({})

    try {
      const result = task 
        ? await updateTask(task.id, formData)
        : await createTask(formData)
      
      if (result.success) {
        onClose()
      } else {
        setError(result.message)
        setErrors(result.errors || {})
      }
    } catch (error) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal show={true} onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {task ? 'Edit Task' : 'Create New Task'}
        </Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form.Group className="mb-3">
            <Form.Label>Task Title *</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              isInvalid={!!errors.title}
            />
            <Form.Control.Feedback type="invalid">
              {errors.title?.[0]}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              isInvalid={!!errors.description}
            />
            <Form.Control.Feedback type="invalid">
              {errors.description?.[0]}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Due Date *</Form.Label>
            <Form.Control
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              required
              min={format(new Date(), 'yyyy-MM-dd')}
              isInvalid={!!errors.due_date}
            />
            <Form.Control.Feedback type="invalid">
              {errors.due_date?.[0]}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Priority *</Form.Label>
            <Form.Select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
              isInvalid={!!errors.priority}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.priority?.[0]}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Assign to (Email) *</Form.Label>
            <div className="position-relative">
              <Form.Control
                type="email"
                name="assignee_email"
                value={formData.assignee_email}
                onChange={handleAssigneeSearch}
                required
                placeholder="Enter user email"
                isInvalid={!!errors.assignee_email}
              />
              <Form.Control.Feedback type="invalid">
                {errors.assignee_email?.[0]}
              </Form.Control.Feedback>
              
              {users.length > 0 && (
                <div className="position-absolute w-100 bg-white border rounded-bottom shadow-sm" style={{ zIndex: 1000 }}>
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="p-2 border-bottom cursor-pointer"
                      onClick={() => handleAssigneeSelect(user)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="fw-bold">{user.name}</div>
                      <small className="text-muted">{user.email}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Form.Group>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Saving...' : (task ? 'Update Task' : 'Create Task')}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default TaskForm
