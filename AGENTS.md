# AGENTS.md

## 1. Project Overview

This repository contains a private, friends-only visual messaging application.

The application allows authenticated users to:

- Add other users as friends.
- Send text messages to accepted friends.
- Send pictures to accepted friends.
- View temporary pictures.
- Save pictures they want to keep.
- Allow unsaved pictures to automatically expire.
- Communicate in real time.

The application is inspired by the temporary visual messaging experience of Snapchat but is intentionally designed as a private friends-only platform.

There is no public social feed or public content discovery.

---

## 2. Core Product Rules

These rules are fundamental and must not be violated.

1. Users can communicate only with accepted friends.
2. Users cannot send messages to strangers.
3. Users cannot access another user's private conversation.
4. Pictures are temporary by default.
5. A recipient can explicitly save a picture.
6. Unsaved temporary pictures must expire according to the configured expiration policy.
7. Backend authorization is authoritative. Never rely only on frontend checks.
8. Private media must not be exposed through unrestricted permanent public URLs.
9. The application should prioritize privacy and simple friend-to-friend communication over social-media features.

---

## 3. Technology Stack

Use the following stack unless explicitly instructed otherwise:

### Frontend

- React
- JavaScript/TypeScript according to the established project convention
- React Router if routing is required
- CSS/Tailwind according to the established UI architecture

### Backend

- Node.js
- Express
- Socket.IO

### Database

- MongoDB
- Mongoose

### Authentication

- JWT or the authentication mechanism explicitly established by the project

### Media

- Cloudinary or another approved object/media storage service

### Optional Infrastructure

- Redis for presence, caching, Socket.IO scaling, or temporary data
- Background jobs for expired-picture cleanup

Do not introduce additional frameworks or infrastructure without a clear reason.

---

## 4. Architecture Principles

Follow these principles:

- Keep frontend, backend, database, and real-time responsibilities clearly separated.
- Keep business rules in the backend.
- Keep controllers thin where possible.
- Put reusable business logic into services.
- Validate input at API boundaries.
- Keep database access isolated from unrelated application logic.
- Use centralized error handling.
- Avoid unnecessary abstraction.
- Prefer simple solutions over premature optimization.
- Design code so that future scaling is possible without overengineering the MVP.

---

## 5. Authorization Rules

Every protected resource must be authorized on the backend.

Before allowing access to a conversation or message:

1. Authenticate the user.
2. Verify that the user is a participant in the conversation.
3. Verify friendship/communication permissions where applicable.
4. Verify that the requested message or media belongs to an accessible conversation.
5. Reject unauthorized access.

Never implement security by hiding UI elements alone.

---

## 6. Temporary Picture Rules

Pictures have a lifecycle:

```text
SENT
  ↓
DELIVERED
  ↓
VIEWED
  ↓
 ├── SAVED
 │
 └── UNSAVED
        ↓
     EXPIRED
```

The backend must be the source of truth for expiration.

Do not rely exclusively on a frontend timer.

When a temporary picture expires:

- It must no longer be accessible.
- Its media should be removed from storage when appropriate.
- The database state should reflect expiration.

---

## 7. Database Guidelines

Use MongoDB with Mongoose.

Expected core entities:

- User
- Friendship
- Conversation
- Message

Do not duplicate data unnecessarily.

Use references between related entities where appropriate.

Add indexes for frequently queried fields.

Examples:

- username/email lookup
- friendship participants
- conversation participants
- conversation messages
- message expiration

Do not add indexes blindly. Add them based on query requirements.

---

## 8. Real-Time Guidelines

Use Socket.IO for real-time behavior such as:

- New messages
- New pictures
- Message delivery
- Message read/view status
- Typing indicators
- Online/offline presence
- Friend notifications

REST APIs should still be used for operations where real-time communication is unnecessary.

Do not use WebSockets for every operation.

---

## 9. API Guidelines

API endpoints must:

- Validate request data.
- Authenticate protected requests.
- Authorize resource access.
- Return consistent response structures.
- Return appropriate HTTP status codes.
- Avoid exposing sensitive information.
- Handle errors consistently.

Never trust IDs, usernames, or permissions supplied by the client.

---

## 10. Media Upload Guidelines

For uploaded pictures:

- Validate MIME type.
- Validate file size.
- Reject unsupported file types.
- Do not store binary image data directly in MongoDB.
- Store media in the configured media storage service.
- Store only necessary metadata and references in MongoDB.
- Ensure expired private media cannot remain publicly accessible indefinitely.

---

## 11. Security Guidelines

Never:

- Commit secrets.
- Hardcode JWT secrets.
- Hardcode database credentials.
- Store plaintext passwords.
- Trust client-provided authorization.
- Expose private conversations.
- Expose unrestricted private media.
- Log passwords, tokens, or sensitive personal information.

Use environment variables for secrets.

Update `.env.example` when a new required environment variable is introduced.

---

## 12. Code Quality

Prefer:

- Small functions
- Clear names
- Single responsibility
- Reusable services
- Consistent error handling
- Explicit validation
- Minimal duplication

Avoid:

- Huge controllers
- Business logic inside React components
- Deeply nested conditionals
- Unnecessary dependencies
- Dead code
- Commenting obvious code

Comments should explain why something exists, not simply what the code does.

---

## 13. Testing

Before considering a feature complete:

1. Run linting.
2. Run relevant tests.
3. Test successful behavior.
4. Test invalid input.
5. Test unauthorized access.
6. Test edge cases.
7. Test the affected frontend flow.

For security-sensitive features, specifically test:

- Non-friend accessing a conversation.
- Non-participant accessing a conversation.
- Expired picture access.
- Unauthorized picture access.
- Invalid media upload.

---

## 14. Git Guidelines

Use small, meaningful commits.

Prefer commit messages such as:

```text
feat: add friend request API
feat: implement temporary picture lifecycle
fix: prevent non-friends from accessing conversations
test: add message authorization tests
refactor: extract conversation service
```

Do not create large unrelated commits.

---

## 15. Agent Workflow

For every feature:

### Step 1 — Understand

Read:

- AGENTS.md
- Relevant files in `/docs`
- Existing implementation

### Step 2 — Plan

Before making significant changes:

- Identify affected modules.
- Identify database changes.
- Identify API changes.
- Identify Socket.IO changes.
- Identify security implications.
- Identify tests required.

### Step 3 — Implement

Make the smallest coherent implementation.

Do not rewrite unrelated code.

### Step 4 — Validate

Run:

- Tests
- Lint
- Build

Fix failures caused by the implementation.

### Step 5 — Report

Summarize:

- What changed
- Files changed
- Tests performed
- Known limitations
- Any decisions requiring human approval

---

## 16. Do Not Guess Critical Product Decisions

If a requirement is ambiguous and the decision affects:

- Security
- Privacy
- Data model
- Authentication
- Message lifecycle
- Picture expiration
- User permissions
- Infrastructure
- Data deletion

Do not silently choose a potentially destructive behavior.

Ask for clarification or document the assumption before implementation.

For small implementation details, use the simplest reasonable solution.

---

## 17. Scope Control

Do not add features simply because they are common in social-media applications.

The current product focuses on:

- Friends
- Private conversations
- Text messages
- Temporary pictures
- Saving pictures
- Real-time communication

Potential future features must not be implemented unless explicitly requested.

---

## 18. Definition of Done

A feature is considered complete only when:

- Implementation is complete.
- API behavior is validated.
- Authorization is validated.
- Relevant tests pass.
- Frontend behavior works.
- Error cases are handled.
- Documentation is updated where necessary.
- No secrets are introduced.
- Existing functionality remains functional.