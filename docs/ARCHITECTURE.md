# System Architecture

## 1. Architecture Overview

The application follows a client-server architecture.

```text
┌───────────────────────┐
│       Frontend        │
│     React / Next      │
└───────────┬───────────┘
            │
       HTTPS / REST
            │
            ▼
┌───────────────────────┐
│       Backend         │
│   Node.js + Express   │
└───────┬───────┬───────┘
        │       │
        │       └──────────────┐
        │                      │
        ▼                      ▼
   ┌─────────┐           ┌───────────┐
   │ MongoDB │           │  Media    │
   │         │           │  Storage  │
   └─────────┘           └───────────┘

            ▲
            │
       WebSocket
            │
     ┌──────┴──────┐
     │  Socket.IO  │
     └─────────────┘
```

---

# 2. Frontend

Responsibilities:

- User interface
- Authentication state
- Friend management UI
- Conversation UI
- Picture selection
- Picture preview
- Real-time event handling
- Local UI state

The frontend must not contain authoritative authorization logic.

---

# 3. Backend

Responsibilities:

- Authentication
- Authorization
- Friend management
- Conversation management
- Message creation
- Picture lifecycle
- Media access
- Business rules
- Real-time event coordination

Recommended structure:

```text
backend/
├── controllers/
├── services/
├── models/
├── routes/
├── middleware/
├── sockets/
├── jobs/
├── utils/
└── config/
```

---

# 4. Database

MongoDB stores:

- Users
- Friendships
- Conversations
- Messages
- Picture metadata
- Message lifecycle information

The actual image binary should be stored outside MongoDB.

---

# 5. Media Storage

An external media storage provider stores pictures.

The application stores:

- Media identifier
- Storage reference
- URL/reference
- File type
- File size
- Expiration information

Media access must respect conversation authorization.

---

# 6. Real-Time Layer

Socket.IO handles:

- New message events
- New picture events
- Delivery events
- View events
- Save events
- Typing events
- Presence events

REST remains the source for persistent resource retrieval and mutation where appropriate.

---

# 7. Temporary Picture Processing

When a picture is viewed:

```text
Client
  ↓
view_picture event/API
  ↓
Backend authorization
  ↓
Update viewedAt
  ↓
Calculate expiration
  ↓
Persist state
```

A background process periodically identifies expired pictures.

```text
Background Job
      ↓
Find expired pictures
      ↓
Mark as EXPIRED
      ↓
Remove media when appropriate
```

The client timer is only a visual representation and must not be the source of truth.

---

# 8. Authorization Boundary

The backend must enforce:

```text
Authenticated?
     ↓
Conversation participant?
     ↓
Friendship valid?
     ↓
Message belongs to conversation?
     ↓
Picture still accessible?
     ↓
ALLOW
```

Any failed check results in rejection.

---

# 9. Scaling Path

### Initial deployment

```text
Frontend
   ↓
Backend
   ↓
MongoDB
   +
Media Storage
```

### Future scaling

```text
                 ┌── Backend Instance 1
Load Balancer ───┼── Backend Instance 2
                 └── Backend Instance 3
                         │
                       Redis
                         │
                      MongoDB
                         │
                   Media Storage
```

Redis can provide shared state and Socket.IO coordination when multiple backend instances are introduced.