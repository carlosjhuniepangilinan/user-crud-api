# User CRUD API

A REST API built with Node.js and Express.js that performs full CRUD operations on user data stored in a local JSON file.

## Features

- ✅ JSON-based data storage (no database required)
- ✅ Full CRUD operations (Create, Read, Update, Delete)
- ✅ Input validation for user data
- ✅ Proper error handling
- ✅ Custom logger middleware
- ✅ RESTful API design

## Project Structure

```
user-crud-api/
┣ data/
┃ ┗ users.json              # JSON file for data storage
┣ routes/
┃ ┗ userRoutes.js           # API route definitions
┣ controllers/
┃ ┗ userController.js       # Business logic for CRUD operations
┣ middleware/
┃ ┗ loggerMiddleware.js     # Custom request logger
┣ utils/
┃ ┗ fileHandler.js          # File read/write utilities
┣ app.js                    # Main application file
┣ package.json              # Project dependencies
┗ README.md                 # Documentation
```

## Installation

1. Navigate to the project directory:
```bash
cd user-crud-api
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get a specific user by ID |
| POST | `/api/users` | Create a new user |
| PUT | `/api/users/:id` | Update user details |
| DELETE | `/api/users/:id` | Delete a user |

## API Usage Examples

### 1. Get All Users
```bash
curl http://localhost:3000/api/users
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "Prashant Pal",
      "email": "prashant@example.com",
      "age": 30
    }
  ]
}
```

### 2. Get Single User
```bash
curl http://localhost:3000/api/users/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Prashant Pal",
    "email": "prashant@example.com",
    "age": 30
  }
}
```

### 3. Create New User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 2,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25
  }
}
```

### 4. Update User
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prashant Pal Updated",
    "email": "prashant.updated@example.com",
    "age": 31
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "Prashant Pal Updated",
    "email": "prashant.updated@example.com",
    "age": 31
  }
}
```

### 5. Delete User
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 1,
    "name": "Prashant Pal",
    "email": "prashant@example.com",
    "age": 30
  }
}
```

## Validation Rules

- **name**: Required, must be a non-empty string
- **email**: Required, must be a valid email format
- **age**: Required, must be a positive number

## Error Handling

The API provides proper error responses for:

- **400 Bad Request**: Invalid input or validation errors
- **404 Not Found**: User not found
- **500 Internal Server Error**: Server errors

### Example Error Response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Name is required and must be a non-empty string",
    "Email must be a valid email address"
  ]
}
```

## Logger Middleware

All incoming requests are logged with:
- Timestamp (ISO format)
- HTTP Method
- Request URL

Example log output:
```
[2025-01-08T13:51:40.000Z] GET /api/users
[2025-01-08T13:52:15.000Z] POST /api/users
[2025-01-08T13:53:20.000Z] PUT /api/users/1
```

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **fs/promises**: File system operations
- **JSON**: Data storage format

## Learning Outcomes

- ✅ Implement CRUD operations using Express.js
- ✅ Use JSON files as lightweight data storage
- ✅ Apply validation and centralized error handling
- ✅ Create and use custom middleware for logging
- ✅ Build RESTful API endpoints
- ✅ Handle asynchronous file operations

## License

ISC
