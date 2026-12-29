BoardLink
BoardLink is a web platform that helps users discover and reserve physical microcontroller boards remotely.

Company: BrainyBeam Technologies
Project: BoardLink
Developer: Divy Shah
Technologies
- React 18, Vite, Tailwind CSS
- React Router v6
- Node.js and Express.js
- MongoDB and Mongoose
- JWT and bcryptjs
Main Features
- Explore development boards
- Register and log in
- View and manage reservations
- Manage customer workspaces
- Admin board and user management
- Monitor hardware status
Project Structure
BoardLink/
├── client/
└── server/
Installation
npm run install:all
Environment Setup
Create server/.env from server/.env.example and configure:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CORS_ORIGINS=http://localhost:3000
Run the Project
Frontend:
npm run dev:client
Backend:
npm run dev:server
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
API Routes
Method	Route	Purpose
POST	/api/auth/register	Register
POST	/api/auth/login	Login
GET	/api/auth/me	Current user
GET	/api/boards	View boards
GET	/api/reservations	View reservations
POST	/api/reservations	Create reservation
GET	/api/users	View users (Admin)
Security
- JWT authentication
- Password hashing with bcryptjs
- Helmet security headers
- CORS allow-list
- Request rate limiting
- Input validation
- 10 KB JSON body limit
Screenshots
Add project screenshots here.
Created by Divy Shah
BrainyBeam Technologies
