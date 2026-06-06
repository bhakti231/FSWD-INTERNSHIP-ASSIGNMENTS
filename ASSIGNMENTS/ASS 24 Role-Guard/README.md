# ASS 24 Role-Guard

This assignment adds role-based authorization for admin and user roles.
It uses `express-validator` to validate authentication requests.

## Folder Structure

```text
ASS 24 Role-Guard
├── .env.example
├── middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models
│   └── User.js
├── package.json
├── README.md
├── routes
│   ├── authRoutes.js
│   └── userRoutes.js
└── server.js
```

## Installation

```bash
npm install
```

Create a `.env` file using `.env.example`.

## Run Command

```bash
npm start
```

## Routes

- `POST /auth/signup`
- `POST /auth/login`
- `GET /users/profile`
- `GET /users/admin-dashboard`
- `GET /users/user-dashboard`
