## Demo


https://github.com/user-attachments/assets/d2a25694-80ed-4ae0-99d4-47d6e2174af8


# Leave Management System

A full-stack web app for requesting, approving and tracking employee leave. It was first built during an Advanced Internship at Sharing Technologies (August to September 2024) and improved afterwards.

## Features

**Employees**
- Request leave with a date picker
- See the remaining balance
- View leave history and change a pending request

**Managers**
- Review pending requests from their team
- Approve or deny each request
- Request their own leave (approved automatically)

**Rules enforced by the server**
- At least 2 days' notice
- No overlap with approved leave
- No request above the remaining balance
- One pending request per employee
- Employee days are deducted only on approval

**Security**
- Passwords hashed with BCrypt
- JWT authentication with employee and manager roles

## Screenshots

![Home](docs/screenshots/home.png)

| Login | Leave request |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Leave request](docs/screenshots/request.png) |

| Manager approval | Leave history |
|---|---|
| ![Pending requests](docs/screenshots/pending.png) | ![History](docs/screenshots/history.png) |

## Tech stack

- **Frontend:** Angular 18, TypeScript, Angular Material
- **Backend:** Java 17, Spring Boot 3.3, Spring Security, Spring Data JPA
- **Database:** MySQL 8.4

## Getting started

You need JDK 17, Node.js 20 and MySQL 8.

### 1. Create the database

```sql
CREATE DATABASE work_leave;
```

### 2. Start the backend

PowerShell:

```powershell
cd back/w_leave
$env:DB_PASSWORD='your_mysql_password'
.\mvnw.cmd spring-boot:run
```

macOS or Linux:

```bash
cd back/w_leave
DB_PASSWORD='your_mysql_password' ./mvnw spring-boot:run
```

The API runs on `http://localhost:8081`, and the tables are created on first start.

### 3. Add demo users

```sql
USE work_leave;

INSERT INTO employer (mat_boss, fname_boss, lname_boss, pass_boss, days_left)
VALUES ('B10001', 'Demo', 'Manager', 'test123', 30);

INSERT INTO employee (mat_emp, fname_emp, lname_emp, pass_emp, mat_boss, days_left)
VALUES ('E10001', 'Demo', 'Employee', 'test123', 'B10001', 30);
```

**Restart the backend** so these passwords get hashed. These accounts are for local testing only.

### 4. Start the frontend

```bash
cd leave_workflow
npm ci
npm start
```

Open `http://localhost:4200`.

| Role | Matricule | Password |
|---|---|---|
| Employee | E10001 | test123 |
| Manager | B10001 | test123 |

## Possible improvements

- Exclude weekends and public holidays
- Add leave types and a reason field
- Add automated tests
- Deploy with Docker
