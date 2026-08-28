# Functional & Non-Functional Requirements

## 1. Authentication

### FR-AUTH-001

A user must be able to create an account using the required registration information.

### FR-AUTH-002

A user must authenticate before accessing protected application functionality.

### FR-AUTH-003

Passwords must never be stored in plaintext.

### FR-AUTH-004

Authenticated users must be able to log out.

---

# 2. Friend Management

### FR-FRIEND-001

A user must be able to search for another registered user.

### FR-FRIEND-002

A user must be able to send a friend request.

### FR-FRIEND-003

A recipient must be able to accept or reject a friend request.

### FR-FRIEND-004

Two users become friends only after the recipient accepts the request.

### FR-FRIEND-005

A user must be able to remove an existing friend.

### FR-FRIEND-006

A user must not be able to send messages to a non-friend.

---

# 3. Conversations

### FR-CHAT-001

A user must be able to open a one-to-one conversation with an accepted friend.

### FR-CHAT-002

Only conversation participants may access the conversation.

### FR-CHAT-003

A conversation must maintain its message history according to the application's message-retention rules.

---

# 4. Text Messages

### FR-TEXT-001

A user must be able to send a text message to an accepted friend.

### FR-TEXT-002

The recipient should receive the message in real time when connected.

### FR-TEXT-003

The system must record message creation time.

### FR-TEXT-004

The system should support message delivery and read status.

---

# 5. Picture Messages

### FR-IMAGE-001

A user must be able to select or capture a picture.

### FR-IMAGE-002

The system must validate uploaded picture type and size.

### FR-IMAGE-003

A picture must be associated with a conversation and sender.

### FR-IMAGE-004

Only authorized conversation participants may access the picture.

### FR-IMAGE-005

Pictures must be temporary by default.

### FR-IMAGE-006

A recipient must be able to explicitly save a picture.

### FR-IMAGE-007

A recipient must be able to skip a picture.

### FR-IMAGE-008

An unsaved picture must automatically expire according to the configured expiration policy.

### FR-IMAGE-009

An expired picture must no longer be accessible.

### FR-IMAGE-010

The system must maintain the picture's lifecycle state.

Possible states:

```text
SENT
DELIVERED
VIEWED
SAVED
EXPIRED
```

---

# 6. Real-Time Communication

### FR-REALTIME-001

The application must support real-time message delivery.

### FR-REALTIME-002

The application must support real-time picture delivery.

### FR-REALTIME-003

The application should support typing indicators.

### FR-REALTIME-004

The application should support online/offline presence.

### FR-REALTIME-005

The application should provide real-time message status updates.

---

# 7. Privacy

### FR-PRIVACY-001

A user must not be able to access another user's private conversation.

### FR-PRIVACY-002

A user must not be able to access private pictures outside their authorized conversations.

### FR-PRIVACY-003

Friendship restrictions must be enforced by the backend.

### FR-PRIVACY-004

Frontend UI restrictions must not be considered sufficient authorization.

---

# 8. Media Storage

### FR-MEDIA-001

Pictures must be stored using external media/object storage.

### FR-MEDIA-002

MongoDB should store picture metadata and references rather than binary image data.

### FR-MEDIA-003

Expired temporary pictures must be removed from active access.

### FR-MEDIA-004

The system should remove expired media from external storage when appropriate.

---

# 9. Non-Functional Requirements

## NFR-001 — Security

Protected APIs must require authentication and authorization.

## NFR-002 — Privacy

Private user content must not be publicly accessible without authorization.

## NFR-003 — Performance

Messages should appear in near real time under normal network conditions.

## NFR-004 — Reliability

Temporary-picture expiration must not depend exclusively on the client remaining online.

## NFR-005 — Maintainability

Frontend, backend, real-time, and database responsibilities should remain separated.

## NFR-006 — Scalability

The architecture should allow future introduction of Redis and multiple backend instances.

## NFR-007 — Observability

The application should provide sufficient logging to diagnose errors without logging sensitive information.

---

# 10. Definition of Done

A feature is complete when:

- Functional requirements are implemented.
- Authentication and authorization are verified.
- Error cases are handled.
- Relevant tests pass.
- Existing features continue working.
- Documentation is updated where required.