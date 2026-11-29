# BookSwap – MERN Capstone Project 22

BookSwap is a campus second-hand textbook marketplace. Students can list books for sale or exchange, search by branch/semester/price, send requests, manage requests, and save wishlist searches that trigger alerts when matching books are listed.

## Stack
- Frontend: React, React Router, Context API, Fetch-like HTTP requests via Axios, Vite
- Backend: Node.js, Express, MongoDB, Mongoose
- Security: bcrypt password hashing, JWT access + refresh tokens, HTTP-only refresh cookie, protected routes, student/admin roles
- Data: Mongoose validation, relationships, text/compound indexes, aggregation pipeline

## Run locally
1. Install Node.js and MongoDB.
2. In `backend`, run `npm install`.
3. Copy `.env.example` to `.env`, set MongoDB URI and long random JWT secrets.
4. Run `npm run dev` in backend.
5. In `frontend`, run `npm install`.
6. Copy `.env.example` to `.env`.
7. Run `npm run dev` in frontend and open the Vite URL (normally http://localhost:5173).

## Main API routes
- POST `/api/auth/register`, POST `/api/auth/login`, POST `/api/auth/refresh`, POST `/api/auth/logout`, GET `/api/auth/me`
- GET `/api/books` (search/filter/pagination), GET `/api/books/for-my-semester`, GET `/api/books/mine`, POST `/api/books`, GET `/api/books/:id`, PUT `/api/books/:id`, DELETE `/api/books/:id`
- POST `/api/requests/:bookId`, GET `/api/requests/mine`, PATCH `/api/requests/:id`
- GET/POST `/api/wishlist`, DELETE `/api/wishlist/:id`
- GET `/api/books/admin/stats` (admin-only aggregation)

## Mandatory project requirements mapping
- MVC structure: `models`, `controllers`, `routes`, `middleware`, `config`
- `.env`: secrets and connection URL are environment variables; never commit `.env`
- Auth: bcrypt, JWT access token and refresh token
- Protected routes: book listing, requests, wishlist and profile routes
- RBAC: `adminOnly` middleware and admin statistics route; students are default role
- Mongoose validation and relationships: User ↔ Book, Book ↔ BookRequest, User ↔ Wishlist/Alert
- Aggregation: admin branch-wise book statistics
- Indexes: unique email, text search, compound listing and wishlist indexes
- Central error middleware: `middleware/errorMiddleware.js`
- Frontend: React Router, controlled forms, Context API, protected pages

## Important notes before submission
- Create an admin account by changing a user's `role` to `admin` in MongoDB Compass (do not expose a public admin-registration form).
- The refresh token is stored as an HTTP-only cookie; configure HTTPS and secure cookie settings for deployment.
- Add your own screenshots, ER diagram, Postman collection and deployment URLs before final submission.
- Test all endpoints and edge cases in Postman. This is a capstone starter implementation; review and test it with your instructor's exact rubric before submission.
