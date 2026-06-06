# ASS 20 MVC-Refactor

This assignment refactors the Task API into MVC architecture.
It also uses `express-validator` for request validation.

## Folder Structure

```text
ASS 20 MVC-Refactor
├── controllers
│   └── taskController.js
├── models
│   └── taskModel.js
├── middleware
│   └── validateRequest.js
├── package.json
├── README.md
├── routes
│   └── taskRoutes.js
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

## Routes

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`
