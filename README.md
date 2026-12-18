# HRMS (Human Resource Management System)

A full-stack web application for managing human resources, built with React (frontend) and Node.js/Express (backend) with MongoDB database.

## Features

- **Authentication**: Secure login and password change functionality
- **Employee Management**: Add, view, edit employees and track attendance
- **Project Management**: Create and manage projects
- **Vacancy Management**: Post and manage job vacancies
- **Salary Management**: Handle employee salaries
- **Payroll Management**: Process payrolls
- **Leave Management**: Manage employee leave requests
- **Todo List**: Task management functionality

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **multer** for file uploads
- **cors** for cross-origin requests

### Frontend
- **React** with **Vite** build tool
- **React Router** for routing
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Framer Motion** for animations
- **React Calendar** for date picking
- **React Data Table Component** for tables
- **jsPDF** for PDF generation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Reactproject-HRMS
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Setup

Create a `.env` file in the `backend` directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hrms
JWT_SECRET=your_jwt_secret_key
```

## Running the Application

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```
   The server will run on `http://localhost:5000`

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (default Vite port)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/changepassword` - Change password

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Add new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Vacancies
- `GET /api/vacancies` - Get all vacancies
- `POST /api/vacancies` - Add new vacancy
- `PUT /api/vacancies/:id` - Update vacancy
- `DELETE /api/vacancies/:id` - Delete vacancy

### Salaries
- `GET /api/salaries` - Get all salaries
- `POST /api/salaries` - Add new salary
- `PUT /api/salaries/:id` - Update salary

### Payrolls
- `GET /api/payrolls` - Get all payrolls
- `POST /api/payrolls` - Add new payroll
- `PUT /api/payrolls/:id` - Update payroll

### Leaves
- `GET /api/leaves` - Get all leave requests
- `POST /api/leaves` - Submit leave request
- `PUT /api/leaves/:id` - Update leave status

### Todos
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Add new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Project Structure

```
Reactproject-HRMS/
├── backend/
│   ├── controllers/     # Route controllers
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── middleware/     # Custom middleware
│   ├── db/            # Database connection
│   ├── uploads/       # File uploads directory
│   ├── package.json
│   └── index.js       # Server entry point
├── frontend/
│   ├── src/
│   │   ├── Components/    # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   ├── utils/        # Utility functions
│   │   ├── images/       # Static images
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # React entry point
│   ├── public/          # Public assets
│   └── package.json
└── README.md
```

## Dependencies

### Backend Dependencies
- `bcrypt`: ^6.0.0
- `cors`: ^2.8.5
- `express`: ^5.1.0
- `jsonwebtoken`: ^9.0.2
- `mongoose`: ^8.17.1
- `multer`: ^2.0.2
- `nodemon`: ^3.1.10
- `path`: ^0.12.7

### Frontend Dependencies
- `axios`: ^1.11.0
- `cors`: ^2.8.5
- `dotenv`: ^17.2.1
- `express`: ^5.1.0
- `flatpickr`: ^4.6.13
- `framer-motion`: ^12.23.22
- `jspdf`: ^3.0.3
- `jspdf-autotable`: ^5.0.2
- `mongoose`: ^8.18.0
- `react`: ^19.1.1
- `react-calendar`: ^6.0.0
- `react-data-table-component`: ^7.7.0
- `react-dom`: ^19.1.1
- `react-flatpickr`: ^4.0.11
- `react-icons`: ^5.5.0
- `react-router-dom`: ^7.8.0
- `styled-components`: ^6.1.19

### Frontend Dev Dependencies
- `@eslint/js`: ^9.32.0
- `@types/react`: ^19.1.9
- `@types/react-dom`: ^19.1.7
- `@vitejs/plugin-react`: ^4.7.0
- `autoprefixer`: ^10.4.21
- `eslint`: ^9.32.0
- `eslint-plugin-react-hooks`: ^5.2.0
- `eslint-plugin-react-refresh`: ^0.4.20
- `globals`: ^16.3.0
- `nodemon`: ^3.1.10
- `postcss`: ^8.5.6
- `tailwindcss`: ^3.4.17
- `vite`: ^7.1.0

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
