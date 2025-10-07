import { useTasks } from '../contexts/TaskContext'
import ListGroup from 'react-bootstrap/ListGroup'
import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Spinner from 'react-bootstrap/Spinner'
import { format, isToday, isPast } from 'date-fns'

const TaskList = ({ tasks, loading, onEdit }) => {
  const { toggleTaskCompletion, deleteTask } = useTasks()

  const handleToggleCompletion = async (task) => {
    await toggleTaskCompletion(task.id)
  }

  const handleDelete = async (task) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task.id)
    }
  }

  const getStatusBadge = (task) => {
    const today = new Date()
    const dueDate = new Date(task.due_date)
    
    if (task.is_completed) {
      return <Badge bg="success">Done</Badge>
    }
    
    if (isPast(dueDate) && !isToday(dueDate)) {
      return <Badge bg="danger">Missed/Late</Badge>
    }
    
    if (isToday(dueDate)) {
      return <Badge bg="warning">Due Today</Badge>
    }
    
    return <Badge bg="info">Upcoming</Badge>
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'danger',
      medium: 'warning',
      low: 'success'
    }
    return <Badge bg={colors[priority]}>{priority.toUpperCase()}</Badge>
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    if (isToday(date)) {
      return 'Today'
    }
    return format(date, 'MMM dd, yyyy')
  }

  if (loading) {
    return (
      <div className="text-center py-4">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <div className="fs-1 mb-3">📝</div>
        <h5>No tasks found</h5>
        <p>Create your first task to get started!</p>
      </div>
    )
  }

  return (
    <ListGroup variant="flush">
      {tasks.map((task) => (
        <ListGroup.Item key={task.id} className="border-bottom">
          <div className="d-flex justify-content-between align-items-start">
            <div className="flex-grow-1">
              <div className="d-flex align-items-center mb-2">
                <Form.Check
                  type="checkbox"
                  checked={task.is_completed}
                  onChange={() => handleToggleCompletion(task)}
                  className="me-3"
                />
                <h6 className={`mb-0 ${task.is_completed ? 'text-decoration-line-through text-muted' : ''}`}>
                  {task.title}
                </h6>
                <div className="ms-auto">
                  {getStatusBadge(task)}
                  <span className="ms-2">{getPriorityBadge(task.priority)}</span>
                </div>
              </div>
              
              {task.description && (
                <p className={`text-muted mb-2 ${task.is_completed ? 'text-decoration-line-through' : ''}`}>
                  {task.description}
                </p>
              )}
              
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  <strong>Due:</strong> {formatDate(task.due_date)}
                  {task.creator && (
                    <span className="ms-3">
                      <strong>Created by:</strong> {task.creator.name}
                    </span>
                  )}
                </small>
                
                <div>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => onEdit(task)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(task)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default TaskList
