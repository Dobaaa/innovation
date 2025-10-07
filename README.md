# 📋 Task Management System

A comprehensive task management application built with **Laravel** backend and **React** frontend, featuring secure user authentication, task assignment, and dynamic status management.

## 🌟 Features

### 🔐 Authentication & Security
- **User Registration & Login** with secure password hashing
- **Session-based authentication** using Laravel Sanctum
- **Protected routes** and API endpoints
- **Input validation** and sanitization to prevent SQL injection and XSS

### 📝 Task Management
- **Create, Read, Update, Delete (CRUD)** operations for tasks
- **Task assignment** to other users by email
- **Priority levels**: Low, Medium, High
- **Due date management** with date validation
- **Task descriptions** (optional)

### 📊 Dynamic Status System
- **Done**: Completed tasks
- **Missed/Late**: Overdue incomplete tasks
- **Due Today**: Tasks due on the current day
- **Upcoming**: Future tasks
- **Color-coded status** indicators for better UX

### 🎯 User Experience
- **Responsive design** with Bootstrap 5
- **Modern dashboard** with task statistics
- **Advanced filtering** by status, priority, and date range
- **Real-time search** for user assignment
- **Intuitive task management** interface

### 🔒 Privacy & Access Control
- **Task visibility restriction**: Users only see tasks assigned to them
- **Creator permissions**: Can reassign or delete tasks they created
- **Assignee permissions**: Can view, edit, and complete assigned tasks

## 🛠️ Technology Stack

### Backend
- **Laravel 12.0** - PHP Framework
- **Laravel Sanctum** - API Authentication
- **SQLite** - Database (configurable to MySQL/PostgreSQL)
- **Carbon** - Date/Time handling
- **PDO** - Secure database queries with prepared statements

### Frontend
- **React 19.1.1** - UI Library
- **React Router DOM 7.9.3** - Client-side routing
- **Bootstrap 5.3.8** - CSS Framework
- **Axios 1.12.2** - HTTP client
- **Date-fns** - Date manipulation
- **Vite 7.1.7** - Build tool

## 🚀 Quick Start

### Prerequisites
- **PHP 8.2+**
- **Composer**
- **Node.js 18+**
- **npm**

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install PHP dependencies**
   ```bash
   composer install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Generate application key**
   ```bash
   php artisan key:generate
   ```

5. **Run database migrations**
   ```bash
   php artisan migrate
   ```

6. **Start Laravel server**
   ```bash
   php artisan serve
   ```
   Server will run at: `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will run at: `http://localhost:5173`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get user's assigned tasks (with filters)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get specific task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `POST /api/tasks/{id}/toggle-completion` - Toggle completion status
- `GET /api/tasks/statistics` - Get task statistics

### Users
- `GET /api/users/search?q={query}` - Search users for assignment
- `GET /api/users` - Get all users

## 🎨 User Interface

### Dashboard Features
- **Task Statistics Cards**: Total, Completed, Pending, Due Today, Overdue
- **Advanced Filters**: Status, Priority, Date Range
- **Task List**: Sorted by due date with color-coded priorities and statuses
- **Quick Actions**: Create, Edit, Delete, Toggle Completion

### Task Form
- **Auto-complete** user search for assignment
- **Date picker** with validation
- **Priority selection** with visual indicators
- **Rich text description** support

## 🔧 Configuration

### Database Configuration
The application uses SQLite by default. To use MySQL or PostgreSQL:

1. Update `backend/.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=task_manager
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

2. Run migrations:
   ```bash
   php artisan migrate
   ```

### API Configuration
Update frontend `src/main.jsx` to change API base URL:
```javascript
axios.defaults.baseURL = 'http://your-backend-url'
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
php artisan test
```

### Frontend Testing
```bash
cd frontend
npm run test
```

## 📁 Project Structure

```
Innovation_Gate/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   └── Models/
│   ├── database/migrations/
│   └── routes/api.php
├── frontend/                # React Application
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   └── App.jsx
└── README.md
```

## 🔒 Security Features

- **Password Hashing**: Laravel's built-in password hashing
- **CSRF Protection**: Laravel Sanctum for API protection
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Eloquent ORM with prepared statements
- **XSS Protection**: Input sanitization and output escaping
- **CORS Configuration**: Proper cross-origin resource sharing

## 🚀 Deployment

### Production Backend
1. Set `APP_ENV=production` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Configure web server (Apache/Nginx)

### Production Frontend
1. Run `npm run build`
2. Serve `dist/` folder with web server
3. Configure API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please create an issue in the repository.

---

**Built with ❤️ using Laravel and React**
