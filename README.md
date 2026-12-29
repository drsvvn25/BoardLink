# BoardLink

Cloud-based remote browser access to physical microcontroller development boards.

## Week 1: Project Setup & Security

### Stack
| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express, MongoDB (Mongoose) |
| Auth | JWT (HS256), bcryptjs |
| Security | Helmet, CORS whitelist, express-rate-limit, express-validator, eslint-plugin-security |

---

## Project Structure

```
BoardLink/
├── client/                   # React frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── layout/       # Navbar, Footer, PublicLayout, DashboardLayout, AdminLayout
│   │   ├── context/          # AuthContext (JWT state)
│   │   ├── hooks/            # Custom hooks
│   │   ├── pages/
│   │   │   ├── public/       # Home, Boards, Docs, Login, Register
│   │   │   ├── dashboard/    # DashboardHome, Reservations, Workspace
│   │   │   └── admin/        # AdminHome, AdminBoards, AdminUsers
│   │   ├── routes/           # AppRoutes.jsx
│   │   └── utils/            # axios api.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── server/                   # Express API
    ├── src/
    │   ├── config/           # db.js (MongoDB connection)
    │   ├── middleware/       # auth.js, rateLimiter.js, errorHandler.js
    │   ├── models/           # User.model.js
    │   ├── routes/           # auth, boards, reservations, users, health
    │   ├── utils/            # jwt.js (sign/verify helpers)
    │   └── index.js          # App entry point
    ├── .env.example
    └── package.json
```

---

## Quick Start

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

```bash
cp server/.env.example server/.env
# Edit server/.env — set MONGO_URI and generate a JWT_SECRET
```

### 3. Run development servers

```bash
# Terminal 1 – Frontend (http://localhost:3000)
npm run dev:client

# Terminal 2 – Backend (http://localhost:5000)
npm run dev:server
```

---

## API Route Map

| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/health` | Public | Health check + DB status |
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, receive JWT |
| GET | `/api/auth/me` | Protected | Current user info |
| GET | `/api/boards` | Public | List all boards |
| GET | `/api/boards/:id` | Public | Board detail |
| POST | `/api/boards` | Admin | Register a board |
| PUT | `/api/boards/:id` | Admin | Update board |
| DELETE | `/api/boards/:id` | Admin | Remove board |
| GET | `/api/reservations` | Customer/Admin | My reservations |
| POST | `/api/reservations` | Customer | Create reservation |
| DELETE | `/api/reservations/:id` | Customer/Admin | Cancel reservation |
| GET | `/api/reservations/admin/all` | Admin | All reservations |
| GET | `/api/users` | Admin | List users |
| GET | `/api/users/:id` | Admin | User detail |
| PUT | `/api/users/:id` | Admin | Update user |

---

## Security Measures

- **Helmet** – Sets 15+ HTTP security headers (X-Frame-Options, HSTS, CSP in production, etc.)
- **CORS whitelist** – Only origins listed in `CORS_ORIGINS` env var are accepted
- **Rate limiting** – 100 req/15 min globally; 10 auth attempts/15 min on `/api/auth`
- **JWT HS256** – Tokens signed with a secret from env; never hardcoded
- **bcryptjs** – Passwords hashed with salt rounds = 12
- **express-validator** – Input validated and sanitised before any DB operation
- **eslint-plugin-security** – Static analysis for common Node.js security pitfalls
- **Body limit** – JSON bodies capped at 10 kb to prevent payload attacks
