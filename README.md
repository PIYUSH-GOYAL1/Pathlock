📌 Project Management System

A full-stack web application where users can register, log in, create projects, and manage tasks.
Built with ASP.NET Core Web API, Entity Framework Core, JWT Authentication, React + Vite, and Tailwind CSS.

🚀 Features
👤 Authentication

User Registration & Login

Secured with JWT (JSON Web Tokens)

Password hashing using ASP.NET Identity

Authenticated users access only their data

📁 Project Management

Create, view, and delete projects

Each project belongs to a logged-in user

✅ Task Management

Create tasks under each project

Mark tasks as completed / pending

🔐 Protected Routes

Frontend protected using React + localStorage JWT

Unauthorized users are redirected to login

🏗️ Tech Stack
Backend (API)
Technology	Purpose
ASP.NET Core Web API	Backend server
Entity Framework Core	ORM
ASP.NET Identity	Authentication
JWT	Token authentication
SQLite	Database
Swagger	API Testing Docs
Frontend
Technology	Purpose
React + Vite	Frontend UI
TypeScript	Typed JavaScript
Tailwind CSS	UI styling
Axios	API requests
React Router	Routing
📂 Folder Structure
project_management_system/
│
├── backend/
│   ├── ProjectManagement.Api/
│   │   ├── Controllers/
│   │   ├── Data/
│   │   ├── Models/
│   │   ├── DTOs/
│   │   ├── Migrations/
│   │   └── Program.cs
│
└── frontend/
    ├── project-management-frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   └── App.tsx
    │   ├── public/
    │   └── vite.config.ts

⚙️ Installation
✅ Backend Setup (ASP.NET Core)
cd backend/ProjectManagement.Api

dotnet restore
dotnet build
dotnet ef database update   # create sqlite database

dotnet run


API will run at:

http://localhost:5074

✅ Frontend Setup (React)
cd frontend/project-management-frontend

npm install


Create .env file:

VITE_API_BASE=http://localhost:5074/api


Run Frontend:

npm run dev


Frontend will run at:

http://localhost:5173

🔑 Default Credentials (if needed)

Use your own registered credentials.

📌 API Endpoints
Auth
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
Projects
Method	Endpoint	Description
GET	/api/projects	Get all user projects
POST	/api/projects	Create project
GET	/api/projects/{id}	Get project details
DELETE	/api/projects/{id}	Delete project
Tasks
Method	Endpoint	Description
POST	/api/projects/{pid}/tasks	Add task
PUT	/api/tasks/{taskId}	Update status
DELETE	/api/tasks/{taskId}	Delete task
🎥 Screenshots (Add later)

✅ Login Page

✅ Register Page

✅ Dashboard

✅ Project & Task UI

🤝 Contributions

Pull requests are welcome. Fork, modify, and enhance the system.

🛡️ Security

Passwords hashed via ASP.NET Identity

JWT stored in localStorage

📄 License

This project is for academic & learning purposes.

✨ Author

Piyush Goyal
Software Developer & ML Enthusiast
