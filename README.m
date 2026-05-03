# Cat-alog API

A simple REST API built with Node.js, Express, and TypeScript for managing cats and their breeds.  
This project was created for learning purposes and follows a layered backend architecture.

---

## Features

- Full CRUD for cats
- Get cat by ID
- List all breeds
- Update cat details
- Delete cats
- Data stored in JSON files

---

## Project Structure

src/
│
├── controllers/   # Handles HTTP requests
├── services/      # Business logic
├── repositories/  # Data access (JSON files)
├── models/        # Type definitions
├── routes.ts      # API routes
├── app.ts         # Express configuration
└── server.ts      # Server entry point

---

## Installation

npm install

---

## Running the project

npm run start:dev

The server will start at:

http://localhost:PORT

(PORT is defined in your .env file)

---

## API Endpoints

### Cats

| Method | Endpoint        | Description           |
|--------|----------------|-----------------------|
| GET    | /api/cats      | Get all cats          |
| GET    | /api/cats/:id  | Get cat by ID         |
| POST   | /api/cats      | Create a new cat      |
| PATCH  | /api/cats/:id  | Update cat details    |
| DELETE | /api/cats/:id  | Delete a cat          |

---

### Breeds

| Method | Endpoint        | Description        |
|--------|----------------|--------------------|
| GET    | /api/breeds    | Get all breeds     |

---

## Example Request (POST /cats)

{
  "id": 21,
  "name": "Nyx",
  "age": 2,
  "breed": "Sphynx",
  "nationality": "Canada",
  "size": "Small",
  "colors": ["Gray"],
  "isAdopted": false,
  "isVaccinated": true,
  "isSterilized": true,
  "isHealthy": true,
  "isCastrated": true,
  "isDewormed": true,
  "details": {
    "weightKg": 3.5,
    "temperament": "Affectionate",
    "energyLevel": "High",
    "goodWithKids": true
  }
}

---

## Technologies

- Node.js
- Express
- TypeScript
- tsx
- CORS

---

## Notes

- Data is stored in JSON files
- No real database is used
- Data may reset depending on how the app is handled
- This project is for learning purposes only

---

## Possible Improvements

- Add a real database (PostgreSQL or MongoDB)
- Add request validation (Zod or Joi)
- Implement authentication and authorization
- Add unit and integration tests
- Add Docker support

---

## Goal

This project aims to practice:

- REST API development
- Backend architecture (Controller → Service → Repository)
- File handling with Node.js
- TypeScript on the backend