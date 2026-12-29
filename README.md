
# BoardLink

**BoardLink (My Chip Server)** is a cloud-based platform that allows users to remotely access physical microcontroller development boards through a web browser.

**Company:** BrainyBeam Technologies  
**Project:** BoardLink  
**Developer:** Divy Shah

## Project Screenshots

### 1. Admin Dashboard

<!-- Add your admin dashboard screenshot here -->
<img width="1280" height="1024" alt="screen" src="https://github.com/user-attachments/assets/4e9bf2c5-7ea1-49aa-ae9b-3371b95ed9e4" />


### 2. Explore Development Boards

<!-- Add your explore boards screenshot here -->
<img width="1280" height="1437" alt="screen" src="https://github.com/user-attachments/assets/ef759d25-ebfd-4b4c-9f7c-a8266338df90" />


### 3. Login and Registration

<!-- Add your login screenshot here -->
<img width="1280" height="1024" alt="screen" src="https://github.com/user-attachments/assets/b3027493-01fe-43b0-8ae4-7897dc0c3e8e" />


### 4. Customer Reservations

<!-- Add your reservations screenshot here -->
<img width="1280" height="1024" alt="screen" src="https://github.com/user-attachments/assets/4f37a45b-8592-4823-9f06-3e999e5c94c2" />

## About the Project

BoardLink helps developers, engineers, and students discover, reserve, and manage physical development boards remotely.

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Router v6
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Main Features

- User Registration and Login
- Explore Development Boards
- Search and Filter Boards
- Board Reservations
- Customer Dashboard
- Workspace Management
- Admin Dashboard
- Board and User Management
- Hardware Status Monitoring


## Project Structure

```text
BoardLink/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   ├── dashboard/
│   │   │   └── admin/
│   │   ├── routes/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd BoardLink
```

Install dependencies:

```bash
npm run install:all
```

## Environment Configuration

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CORS_ORIGINS=http://localhost:3000
```

Do not upload your actual `.env` file or secret keys to GitHub.

## Run the Project

**Start Frontend:**

```bash
npm run dev:client
```

Frontend: `http://localhost:3000`

**Start Backend:**

```bash
npm run dev:server
```

Backend: `http://localhost:5000`

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server health check |
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Current user details |
| GET | `/api/boards` | Get all boards |
| GET | `/api/boards/:id` | Get board details |
| POST | `/api/boards` | Add board (Admin) |
| PUT | `/api/boards/:id` | Update board (Admin) |
| DELETE | `/api/boards/:id` | Delete board (Admin) |
| GET | `/api/reservations` | Get reservations |
| POST | `/api/reservations` | Create reservation |
| GET | `/api/users` | Get users (Admin) |

## Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Helmet security headers.
- CORS origin whitelist.
- API rate limiting.
- Input validation using express-validator.
- JSON request body limited to 10 KB.
- Environment variables for sensitive information.

## Project Status

**Week 1: Project Setup & Security**

- Frontend and backend setup.
- MongoDB configuration.
- Authentication setup.
- API route structure.
- Security middleware configuration.

## Developer

**Divy Shah**

BoardLink – BrainyBeam Technologies
