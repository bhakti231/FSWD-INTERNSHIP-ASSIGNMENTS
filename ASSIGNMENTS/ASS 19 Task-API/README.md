# ASS 19 Task-API

This Express API performs CRUD operations for a task manager. Test the routes using Postman.
It uses `express-validator` to validate required API fields.

## Folder Structure

```text
ASS 19 Task-API
├── package.json
├── README.md
└── server.js
```

## Installation

```bash
npm install
```

## Run Command

```bash
npm start
```

## Postman Routes

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

Example POST body:

```json
{
  "title": "Complete assignment"
}
```
