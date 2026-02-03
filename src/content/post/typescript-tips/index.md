---
title: "TypeScript Tips I Wish I Knew Earlier"
description: "A collection of TypeScript patterns and tricks that have improved my code quality"
publishDate: "15 Jan 2025"
tags: ["typescript", "javascript", "tips"]
category: "learning"
coverImage:
  src: "./cover.jpg"
  alt: "Code on a computer screen"
---

## Introduction

After years of writing TypeScript, I've accumulated some patterns that I find myself reaching for again and again.

## Tip 1: Use `satisfies` for type checking without widening

The `satisfies` operator lets you validate that an expression matches a type without changing the inferred type.

```typescript
const colors = {
  red: "#ff0000",
  green: "#00ff00",
  blue: "#0000ff",
} satisfies Record<string, string>;
```

## Tip 2: Template literal types

You can create powerful string patterns using template literals in types.

```typescript
type EventName = `on${Capitalize<string>}`;
```

More tips coming soon!
