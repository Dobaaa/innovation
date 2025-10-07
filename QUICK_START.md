# 🚀 Quick Start Guide

## 📋 Task Management System - Setup & Usage

### 🔧 Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- npm

### ⚡ Quick Setup

#### 1. Backend Setup (Laravel)
```bash
cd backend
composer install
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```
**Backend will run at:** `http://localhost:8000`

#### 2. Frontend Setup (React)
```bash
cd frontend
npm install
npm run dev
```
**Frontend will run at:** `http://localhost:5173`

### 🧪 Test Credentials

**Login with test user:**
- **Email:** `test@example.com`
- **Password:** `password`

### 🎯 Key Features to Test

1. **Login/Register** - Create new account or use test credentials
2. **Dashboard** - View task statistics and overview
3. **Create Task** - Click "Create New Task" button
4. **Assign Tasks** - Search for users by email to assign tasks
5. **Filter Tasks** - Use filters by status, priority, date range
6. **Edit/Complete** - Click edit or toggle completion checkbox
7. **Delete Tasks** - Remove tasks you created or are assigned to

### 📊 Task Status System

- **✅ Done** - Completed tasks (green)
- **⚠️ Missed/Late** - Overdue tasks (red)
- **📅 Due Today** - Tasks due today (yellow)
- **🔮 Upcoming** - Future tasks (blue)

### 🔒 Security Features

- **User Isolation** - Users only see their assigned tasks
- **Creator Rights** - Can reassign/delete tasks they created
- **Assignee Rights** - Can edit/complete assigned tasks
- **Secure Authentication** - Session-based with Laravel Sanctum

### 🎨 UI Features

- **Responsive Design** - Works on mobile and desktop
- **Color-coded Priorities** - High (red), Medium (yellow), Low (green)
- **Real-time Search** - Auto-complete for user assignment
- **Advanced Filtering** - Multiple filter combinations
- **Statistics Dashboard** - Overview of task status

### 🐛 Troubleshooting

**Backend Issues:**
- Check if Laravel server is running on port 8000
- Verify database migration completed successfully
- Check `.env` file configuration

**Frontend Issues:**
- Ensure React dev server is running on port 5173
- Check browser console for API errors
- Verify axios base URL in `main.jsx`

**Common Errors:**
- **CORS Issues** - Backend CORS middleware should handle this
- **Authentication Failed** - Check if user exists in database
- **Task Assignment Failed** - Verify assignee email exists

### 📱 Mobile Usage

The application is fully responsive and works great on mobile devices. All features are accessible through touch interfaces.

### 🔄 Data Refresh

- **Statistics** update automatically after task changes
- **Task List** refreshes when filters are applied
- **Real-time** status updates when tasks are completed

---

**🎉 You're all set! Start managing your tasks efficiently!**
