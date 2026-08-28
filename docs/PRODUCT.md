# Product Specification

## 1. Product Name

BudD - Private Friends-Only Visual Messaging Application

---

## 2. Product Vision

Create a private social communication space where people can share everyday moments with their friends without the public-social-media experience.

The application should focus on **private conversations and temporary picture sharing** rather than public content.

---

## 3. Problem

Traditional social-media applications often contain:

- Public feeds
- Unknown users
- Suggested accounts
- Public content
- Large social networks
- Content that remains permanently visible

The goal of this application is to provide a much smaller and more private experience.

A user should be able to communicate with their friends without being exposed to a large public social network.

---

## 4. Target User

The primary user is someone who wants to:

- Chat with their friends.
- Send casual pictures.
- Receive pictures from friends.
- Share temporary moments.
- Keep selected pictures.
- Avoid public social-media features.

---

## 5. Core User Experience

The central interaction is:

```text
Friend sends picture
        ↓
I receive it
        ↓
I open it
        ↓
I view it
        ↓
 ┌───────────────┐
 ↓               ↓
SAVE            SKIP
 ↓               ↓
Keep it       It disappears
```

---

## 6. Privacy Model

The application is friends-only.

### Users can:

- Search for users.
- Send friend requests.
- Accept friend requests.
- Communicate with accepted friends.

### Users cannot:

- Send messages to strangers.
- Access private conversations.
- View another user's private pictures without permission.
- Browse a public social feed.

---

## 7. Messaging

The application supports:

### Text

Normal text messages between friends.

### Pictures

Temporary pictures that:

- Can be sent to friends.
- Can be viewed by the recipient.
- Can be saved.
- Automatically disappear if not saved.

---

## 8. Picture Behavior

A picture is temporary by default.

The recipient has two choices:

### Save

The picture becomes persistent and remains available according to the application's saved-media policy.

### Skip

The picture remains temporary and eventually expires.

The exact expiration duration is configurable and should not be hardcoded into the user interface.

---

## 9. MVP Features

### Authentication

- Registration
- Login
- Logout
- Profile

### Friends

- Search users
- Send request
- Accept request
- Reject request
- Remove friend

### Chat

- One-to-one conversations
- Text messages
- Picture messages

### Temporary Pictures

- View picture
- Save picture
- Skip picture
- Automatic expiration

### Real-Time

- New message
- New picture
- Delivery status
- View status
- Typing indicator
- Online/offline presence

---

## 10. Out of Scope

The initial version does not include:

- Public feed
- Public stories
- Followers
- Likes on public posts
- Discover page
- Advertising
- Public creator profiles
- Voice calls
- Video calls
- Live streaming

These may be considered later.

---

## 11. Future Possibilities

Potential future features:

- Group chats
- Group picture sharing
- View-once pictures
- Custom expiration duration
- Image filters
- Camera integration
- Push notifications
- Screenshot notifications
- Voice messages
- Video calls
- End-to-end encryption