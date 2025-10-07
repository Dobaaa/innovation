import { useEffect, useState } from 'react'
import { useTasks } from '../contexts/TaskContext'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'
import TaskFilters from '../components/TaskFilters'
import TaskStatistics from '../components/TaskStatistics'
import Spinner from 'react-bootstrap/Spinner'

const Dashboard = () => {
  const { 
    tasks, 
    statistics, 
    loading, 
    fetchTasks, 
    fetchStatistics,
    filters 
  } = useTasks()
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    // Fetch all tasks without any filters initially
    fetchTasks()
    fetchStatistics()
  }, [])

  const handleCreateTask = () => {
    setEditingTask(null)
    setShowTaskForm(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setShowTaskForm(true)
  }

  const handleCloseTaskForm = () => {
    setShowTaskForm(false)
    setEditingTask(null)
  }

  if (loading && tasks.length === 0) {
    return (
      <Container className="py-5">
        <div className="d-flex justify-content-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    )
  }

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>📋 Task Dashboard</h2>
            <Button variant="primary" onClick={handleCreateTask}>
              + Create New Task
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <TaskStatistics statistics={statistics} />
        </Col>
      </Row>

      <Row>
        <Col lg={3}>
          <Card>
            <Card.Header>
              <h5>Filters</h5>
            </Card.Header>
            <Card.Body>
              <TaskFilters />
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={9}>
          <Card>
            <Card.Header>
              <h5>My Tasks ({tasks.length})</h5>
            </Card.Header>
            <Card.Body>
              <TaskList 
                tasks={tasks}
                loading={loading}
                onEdit={handleEditTask}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onClose={handleCloseTaskForm}
        />
      )}
    </Container>
  )
}

export default Dashboard
