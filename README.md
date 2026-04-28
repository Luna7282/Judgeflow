# Judgeflow

Judgeflow (formerly Leetlab) is a full-stack web application designed for practicing and managing coding problems. Built with React and Node.js, it supports viewing challenges, writing solutions via an integrated code editor, and safely executing code using the Judge0 API.

## 🚀 Technologies Used

- **Frontend**: React.js, Vite, TailwindCSS v4, DaisyUI, Monaco Editor, Zustand, React Router
- **Backend**: Node.js, Express.js, Prisma ORM, PostgreSQL
- **Code Execution**: Judge0 API

---

## 🛠 Prerequisites

Before you start, make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v18 or higher recommended)
- [Docker](https://www.docker.com/) (to run PostgreSQL locally)

---

## ⚙️ Setup Instructions

### 1. Database Setup (via Docker)
Start by running a local instance of PostgreSQL using Docker. For example:
```bash
docker run --name judgeflow-db -e POSTGRES_PASSWORD=mypassword -e POSTGRES_USER=myuser -e POSTGRES_DB=postgres -p 5432:5432 -d postgres
```

### 2. Backend Setup
Navigate to the `backend` directory and set up the server dependencies and database schemas.

```bash
cd backend
npm install
```

**Environment Variables**
Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=8081
# Using 127.0.0.1 instead of localhost prevents slow IPv6 resolution timeouts on Windows
DATABASE_URL="postgresql://myuser:mypassword@127.0.0.1:5432/postgres"
JWT_SECRET=your_super_secret_jwt_key
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
```

**Initialize Database**
Push the Prisma schemas to your PostgreSQL container and generate the Prisma Client:
```bash
npx prisma generate
npx prisma db push
```

**Start the Server**
```bash
npm run dev
```
*(The backend will run on `http://localhost:8081`)*

---

### 3. Frontend Setup
Open a new terminal window, navigate to the `frontend` directory, install dependencies, and run the Vite server.

```bash
cd frontend
npm install
npm run dev
```
*(The frontend will run on `http://localhost:5173`)*

---

## ✨ Features

- **Code Editor**: An intuitive Monaco-based IDE right in the browser.
- **Problem Sandbox**: Code execution handled via integration with Judge0.
- **Problem Bank**: Dedicated components to view strings, algorithms, and dynamic programming tasks.
- **User Authentication**: Secure token-based auth with user roles (Admin & User).
- **Responsive Design**: Utilizing modern UI tools like DaisyUI and Tailwind CSS for mobile and desktop screens.

Enjoy coding and practicing with Judgeflow!
