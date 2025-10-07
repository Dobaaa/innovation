import { useTasks } from '../contexts/TaskContext'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

const TaskFilters = () => {
  const { filters, applyFilters, clearFilters } = useTasks()

  const handleFilterChange = (field, value) => {
    applyFilters({ [field]: value })
  }

  const handleClearFilters = () => {
    clearFilters()
  }

  return (
    <div>
      <Row className="g-2">
        <Col>
          <Form.Group>
            <Form.Label className="small">Status</Form.Label>
            <Form.Select
              size="sm"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Done">Done</option>
              <option value="Missed/Late">Missed/Late</option>
              <option value="Due Today">Due Today</option>
              <option value="Upcoming">Upcoming</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row className="g-2 mt-2">
        <Col>
          <Form.Group>
            <Form.Label className="small">Priority</Form.Label>
            <Form.Select
              size="sm"
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row className="g-2 mt-2">
        <Col>
          <Form.Group>
            <Form.Label className="small">From Date</Form.Label>
            <Form.Control
              type="date"
              size="sm"
              value={filters.date_from}
              onChange={(e) => handleFilterChange('date_from', e.target.value)}
            />
          </Form.Group>
        </Col>
      </Row>

      <Row className="g-2 mt-2">
        <Col>
          <Form.Group>
            <Form.Label className="small">To Date</Form.Label>
            <Form.Control
              type="date"
              size="sm"
              value={filters.date_to}
              onChange={(e) => handleFilterChange('date_to', e.target.value)}
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="mt-3">
        <Button
          variant="outline-secondary"
          size="sm"
          className="w-100"
          onClick={handleClearFilters}
        >
          Clear Filters
        </Button>
      </div>
    </div>
  )
}

export default TaskFilters
