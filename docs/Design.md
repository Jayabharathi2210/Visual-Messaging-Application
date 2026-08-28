---
tokens:
  color:
    primary:
      value: "#DDD0C2"
      usage: "Primary brand surface, selected controls, soft emphasis."
    secondary:
      value: "#D5B7AF"
      usage: "Secondary brand surface, accents, friend-oriented highlights."
    background:
      value: "#B79C8A"
      usage: "Application-level background and large atmospheric surfaces."
    neutral:
      value: "#F7F2EC"
      usage: "Primary content surface, cards, inputs, dialogs."
    semantic:
      value: "#7E675A"
      usage: "Semantic accent for borders, icons, secondary actions, and state indicators. Do not use as body text when AAA contrast is not achieved."
    text:
      primary:
        value: "#3D302B"
        usage: "Primary typography on light surfaces."
      secondary:
        value: "#57463E"
        usage: "Secondary typography on light surfaces."
      onDark:
        value: "#F7F2EC"
        usage: "Typography on sufficiently dark surfaces."
    states:
      success:
        value: "#496B55"
        usage: "Successful actions and positive confirmation."
      warning:
        value: "#725A32"
        usage: "Warnings and attention states."
      error:
        value: "#7A403B"
        usage: "Errors, destructive actions, and validation failures."
      info:
        value: "#4D626B"
        usage: "Informational states."
      focus:
        value: "#57463E"
        usage: "Accessible keyboard focus indicator."
  typography:
    family: "Roboto, sans-serif"
    scale:
      xs: "12px"
      sm: "16px"
      md: "20px"
      lg: "24px"
      xl: "28px"
      2xl: "32px"
      3xl: "36px"
      4xl: "40px"
      5xl: "44px"
      6xl: "48px"
    weights:
      regular: 400
      medium: 500
      semibold: 600
      bold: 700
    lineHeight:
      tight: 1.2
      normal: 1.5
      relaxed: 1.7
  spacing:
    unit: "8px"
    values:
      0: "0px"
      1: "8px"
      2: "16px"
      3: "24px"
      4: "32px"
      5: "40px"
      6: "48px"
      7: "56px"
      8: "64px"
      9: "72px"
      10: "80px"
      11: "88px"
      12: "96px"
  layout:
    maxWidth: "1200px"
    pagePadding:
      compact: "16px"
      default: "24px"
      loose: "32px"
    contentGap:
      compact: "16px"
      default: "24px"
      loose: "32px"
  depth:
    none: "none"
    low: "0 2px 8px rgba(61, 48, 43, 0.08)"
    medium: "0 4px 16px rgba(61, 48, 43, 0.12)"
    high: "0 8px 32px rgba(61, 48, 43, 0.16)"
  radius:
    none: "0px"
    sm: "8px"
    md: "16px"
    lg: "24px"
    xl: "32px"
    pill: "9999px"
  accessibility:
    minimumTextContrast: "WCAG AAA"
    minimumLargeTextContrast: "WCAG AAA"
    focusIndicator: "Visible on all interactive elements"
    forbiddenBackground: "#000000"
---

# Design System — Private Friends-Only Visual Messaging

## Product Brief

### Purpose

The product is a private, real-time visual messaging application designed for small, trusted social circles.

The core experience is:

> **Connect with friends → send a picture or message → view it → save it or let it disappear.**

The product deliberately avoids the public-social-media model. There is no public feed, public follower system, public content discovery, or emphasis on engagement metrics.

### Core User Jobs

The interface must help users accomplish these jobs quickly:

1. Find and manage trusted friends.
2. Start a private conversation.
3. Send text messages.
4. Capture or select a picture.
5. Send a temporary picture.
6. Understand whether a picture was sent, delivered, viewed, saved, or expired.
7. Save a picture intentionally.
8. Move naturally between conversations without losing context.
9. Understand privacy and visibility at every important interaction.

### Emotional Direction

The product should feel:

- Private
- Warm
- Casual
- Friendly
- Calm
- Personal
- Lightweight

The visual language should feel closer to a private digital space than a conventional enterprise dashboard.

Avoid overly corporate layouts, excessive gradients, aggressive colors, dense tables, and gamification-heavy interfaces.

---

# Design Principles & Boundaries

## 1. Private by Default

Every visual decision should reinforce that communication happens between trusted people.

Use clear friend relationships, recognizable avatars, conversation context, and privacy cues.

Never visually imply that content is publicly discoverable.

## 2. Conversation First

The primary interface hierarchy should prioritize:

1. Current conversation
2. Message composer
3. Temporary picture interaction
4. Friend context
5. Secondary navigation

Do not allow secondary features to visually compete with the conversation.

## 3. Picture-Centric Without Becoming Media-Heavy

Pictures are a primary communication medium, but the interface should remain lightweight.

Use generous image surfaces and restrained surrounding UI.

Do not surround pictures with excessive borders, badges, gradients, or decorative effects.

## 4. 8px Layout Rhythm

All spacing must use the 8px grid.

Preferred values:

- 8px
- 16px
- 24px
- 32px
- 40px
- 48px
- 56px
- 64px
- 72px
- 80px
- 96px

Do not introduce arbitrary spacing such as 13px, 18px, 27px, or 35px.

## 5. 1200px Maximum Content Width

Desktop content must not exceed a 1200px container.

The main application shell should use:

```text
max-width: 1200px
margin-inline: auto