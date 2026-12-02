# Node.js + Express.js + MongoDB Backend

A scalable and modular REST API backend built using Node.js, Express.js, and MongoDB with Mongoose. This project includes JWT authentication, password hashing, request validation, centralized error handling, security middleware, and environment-based configuration.

## 🚀 Features

- RESTful API architecture
- MongoDB database integration using Mongoose
- JWT-based authentication
- Secure password hashing using bcryptjs
- User registration and login
- Request validation using express-validator
- Centralized error handling
- API rate limiting
- HTTP security using Helmet
- CORS configuration
- Cookie parsing
- Response compression
- HTTP request logging using Morgan
- Environment variable management
- Modular MVC architecture

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |
| Helmet | HTTP security |
| Morgan | HTTP request logging |
| Express Validator | Request validation |
| Nodemon | Development server |

## 📁 Project Structure

```text
node-mongodb-backend/
│
├── src/
│   ├── config/
│   │   ├── config.js
│   │   └── database.js
│   │
│   ├── controllers/
│   │   └── auth.controller.js
│   │
│   ├── services/
│   │   └── auth.service.js
│   │
│   ├── models/
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── index.js
│   │   └── auth.routes.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── notFound.middleware.js
│   │   └── validate.middleware.js
│   │
│   ├── validations/
│   │   └── auth.validation.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── asyncHandler.js
│   │
│   ├── app.js
│   └── server.js
│
├── logs/
├── .env
├── .env.example
├── .gitignore
├── .eslintrc.json
├── package.json
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd node-mongodb-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
NODE_ENV=development
PORT=8088

MONGODB_URI=mongodb://127.0.0.1:27017/my_database

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000

BCRYPT_SALT_ROUNDS=12
```

### 5. Start MongoDB

Make sure your local MongoDB service is running, or configure your MongoDB Atlas connection string.

### 6. Start development server

```bash
npm run dev
```

### 7. Start production server

```bash
npm start
```

## 🔗 API Endpoints

Base URL:

```text
http://localhost:8088/api/v1
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user |

### Register User

**Endpoint:** `POST /auth/register`

Request body:

```json
{
  "name": "Rakesh",
  "email": "rakesh@example.com",
  "password": "Password@123"
}
```

### Login User

**Endpoint:** `POST /auth/login`

Request body:

```json
{
  "email": "rakesh@example.com",
  "password": "Password@123"
}
```

## 📦 NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🔐 Security

- Store sensitive credentials in environment variables.
- Never commit `.env` files.
- Hash passwords before storing them.
- Use JWT authentication for protected APIs.
- Configure CORS for trusted frontend origins.
- Use Helmet for HTTP security headers.
- Apply rate limiting to protect APIs.

## 🧪 API Testing

Use Postman to test API endpoints.

## 🚀 Future Improvements

- Refresh token authentication
- User profile management
- Role-based access control
- Password reset using email
- File uploads with AWS S3
- Pagination, filtering and searching
- Swagger API documentation
- Docker deployment
- Automated testing

## 👨