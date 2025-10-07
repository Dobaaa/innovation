import Card from 'react-bootstrap/Card'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

const TaskStatistics = ({ statistics }) => {
  const stats = [
    {
      title: 'Total Tasks',
      value: statistics.total || 0,
      color: 'primary',
      icon: '📊'
    },
    {
      title: 'Completed',
      value: statistics.completed || 0,
      color: 'success',
      icon: '✅'
    },
    {
      title: 'Pending',
      value: statistics.pending || 0,
      color: 'warning',
      icon: '⏳'
    },
    {
      title: 'Due Today',
      value: statistics.due_today || 0,
      color: 'info',
      icon: '📅'
    },
    {
      title: 'Overdue',
      value: statistics.overdue || 0,
      color: 'danger',
      icon: '⚠️'
    }
  ]

  return (
    <Row className="g-3">
      {stats.map((stat, index) => (
        <Col key={index} md={6} lg={2}>
          <Card className={`border-${stat.color} h-100`}>
            <Card.Body className="text-center">
              <div className="fs-1 mb-2">{stat.icon}</div>
              <Card.Title className={`text-${stat.color} mb-1`}>
                {stat.value}
              </Card.Title>
              <Card.Text className="text-muted small">
                {stat.title}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  )
}

export default TaskStatistics
