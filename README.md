# TeamFlow – Team Project Management System

TeamFlow is a web-based team project management application designed to help teams organize projects, manage tasks, assign responsibilities, and track project progress in one place.

## Features

- User registration and login
- Secure authentication using JWT
- Password encryption using BCrypt
- Create, view, update, and delete projects
- Add and remove project team members
- Create, update, and delete tasks
- Assign tasks to team members
- Manage task status and priority
- Track task deadlines and project progress
- Dashboard with project and task statistics

## Technology Stack

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- Maven
- MySQL
- JWT Authentication

### Frontend
- React
- JavaScript
- HTML
- CSS
- Vite
- Axios
- React Router

## Project Structure

```text
teamflow-backend/
├── src/
│   └── main/
│       ├── java/
│       └── resources/
├── teamflow-frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── pom.xml
├── .gitignore
└── README.md
```

## Prerequisites

Make sure you have installed:

- JDK 21
- Node.js and npm
- MySQL 8
- Git
- Visual Studio Code (recommended)

## Setup and Run

### 1. Clone the repository

```bash
git clone https://github.com/Neeraja-bhumi/teamflow.git
cd teamflow
```

### 2. Configure the MySQL database

Create a database named:

```sql
CREATE DATABASE teamflow_db;
```

Configure your local database username and password in:

`src/main/resources/application.properties`

Do not upload your actual database credentials to GitHub.

### 3. Run the backend

From the main project folder, open a terminal and execute:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 4. Run the frontend

Open another terminal and execute:

```powershell
cd teamflow-frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal, usually:

`http://localhost:5173`

## Authentication and Security

- Passwords are encrypted using BCrypt.
- JWT is used for authentication.
- Protected API endpoints require a valid authentication token.
- Database credentials and local configuration files are excluded from Git.

## Future Improvements

- Kanban board with drag-and-drop functionality
- Enhanced project analytics
- User profile management
- Email notifications
- Improved mobile responsiveness

## Author

Developed as a B.Tech Computer Science and Engineering (Artificial Intelligence) portfolio project.

## License

This project is currently available for educational and portfolio purposes.
