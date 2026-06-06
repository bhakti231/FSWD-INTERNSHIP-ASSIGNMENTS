# ASS 23 Secure-Login

This assignment builds authentication with signup, login, bcrypt password hashing and JWT authentication.
It uses `express-validator` to validate signup and login input.

## Folder Structure

```text
ASS 23 Secure-Login
├── .env.example
├── middleware
│   └── authMiddleware.js
├── models
│   └── User.js
├── package.json
├── README.md
├── routes
│   └── authRoutes.js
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
- `GET /auth/profile`
