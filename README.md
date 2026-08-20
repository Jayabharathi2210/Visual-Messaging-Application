# Private Friends-Only Chat

A private, real-time visual messaging application for sharing text and temporary pictures with friends.

The application is inspired by the temporary picture-sharing experience of Snapchat but intentionally removes the public social-media experience.

## Concept

The application is designed around a simple idea:

> Share moments privately with your friends without being part of a large public social network.

Users can:

- Add friends
- Chat with accepted friends
- Send text messages
- Send pictures
- View temporary pictures
- Save pictures they want to keep
- Let unsaved pictures automatically disappear

There is no public feed or public content discovery.

---

## Core Flow

```text
Create Account
      ↓
Add Friends
      ↓
Friend Accepts
      ↓
Start Conversation
      ↓
Send Text / Picture
      ↓
Friend Views Picture
      ↓
 ┌─────────────┐
 ↓             ↓
SAVE          SKIP
 ↓             ↓
Keep        Disappear
```

---

## Technology

### Frontend

- React / Next.js

### Backend

- Node.js
- Express
- Socket.IO

### Database

- MongoDB
- Mongoose

### Authentication

- JWT
- bcrypt/Argon2

### Media

- Cloudinary / S3-compatible storage

### Optional

- Redis
- Background job processing

---

## Project Structure

```text
.
├── client/
├── server/
├── docs/
│   ├── PRODUCT.md
│   ├── REQUIREMENTS.md
│   └── ARCHITECTURE.md
├── AGENTS.md
├── README.md
└── .env.example
```

---

## Getting Started

### Prerequisites

Install:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

Configure the required environment variables using `.env.example`.

---

## Development

Install dependencies:

```bash
npm install
```

Start the development server using the project's configured development command.

The exact frontend and backend commands will be documented here once the project structure is finalized.

---

## Core Rules

1. Only accepted friends can communicate.
2. Backend authorization is mandatory.
3. Pictures are temporary by default.
4. Recipients can save pictures.
5. Unsaved pictures expire automatically.
6. Private media must not be publicly accessible without authorization.
7. Real-time communication uses Socket.IO.
8. Sensitive information must never be committed to Git.

---

## Documentation

| Document | Purpose |
|---|---|
| `AGENTS.md` | Instructions for AI coding agents |
| `docs/PRODUCT.md` | Product vision and scope |
| `docs/REQUIREMENTS.md` | Functional and non-functional requirements |
| `docs/ARCHITECTURE.md` | System architecture |
| `README.md` | Developer overview and setup |

Additional technical documents such as API, database, real-time events, media handling, and security documentation can be added as the implementation evolves.

---

## Project Status

Currently under development.

The initial target is a functional MVP supporting:

- Authentication
- Friends
- One-to-one chat
- Text messages
- Picture messages
- Temporary pictures
- Save/skip behavior
- Real-time communication