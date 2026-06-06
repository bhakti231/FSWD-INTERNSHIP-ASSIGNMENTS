# ASS 25 Connect-the-Stack

This assignment connects a React frontend with a Node.js and Express backend API.
The frontend uses `axios` for API communication.

## Folder Structure

```text
ASS 25 Connect-the-Stack
├── backend
│   ├── package.json
│   └── server.js
├── frontend
│   ├── index.html
│   ├── package.json
│   └── src
│       ├── App.css
│       ├── App.jsx
│       └── main.jsx
├── package.json
└── README.md
```

## Installation

```bash
npm run install-all
```

## Run Commands

Open two terminals:

```bash
npm run backend
```

```bash
npm run frontend
```

## API Routes

- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
