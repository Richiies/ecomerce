# E-commerce Platform Assignment

This repository now contains two implementations of the same e-commerce platform:

- Legacy stack: Express REST API + React JavaScript frontend
- New stack: NestJS GraphQL API + React TypeScript frontend

The new stack is intended for training and project alignment with NestJS, GraphQL, and TypeScript-heavy environments.

## Implemented Features

### User Roles
- Admin
  - Add, edit, and delete products
  - View all customer orders
  - Update order status
- Customer
  - Browse products
  - Search and filter products by category and price
  - Add, update, and remove items in cart
  - Place orders and view own order history

### Product Features
- Product listing with category, title, price, stock, and image
- Search by product title
- Filters
  - Category
  - Minimum price
  - Maximum price
- Sorting
  - Latest
  - Price low to high
  - Price high to low

### Cart and Orders
- Add products to cart
- Increase and decrease quantity
- Remove cart item
- Auto-calculate cart subtotal and total
- Checkout flow converts cart into order
- Orders store item snapshot, user, shipping address, payment status, and order status

### Payment
- Stripe Payment Intent integration
- Frontend-ready card payment flow

## Tech Stack

### Legacy Stack
- Backend: Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs, Stripe
- Frontend: React, Redux Toolkit, React Router, Axios

### New Stack
- Backend: NestJS, GraphQL (code-first), MongoDB/Mongoose, JWT, Stripe, TypeScript
- Frontend: React + TypeScript, Apollo Client, Redux Toolkit (auth state), React Router

## High-Level Architecture Diagram

Draw.io source file:
- [docs/diagrams/high-level-architecture.drawio](docs/diagrams/high-level-architecture.drawio)

Mermaid view:

```mermaid
graph LR
	A[Frontend React TypeScript + Apollo] -->|GraphQL| B[Backend NestJS GraphQL API]
	B --> C[(MongoDB)]
	B --> D[Stripe Payment Gateway]

	B --> B1[Auth Resolver + JWT Guard]
	B --> B2[Products Resolver + Admin Guard]
	B --> B3[Cart Resolver + User Guard]
	B --> B4[Orders Resolver + User/Admin Guard]
	B --> B5[Payment Resolver + Stripe Service]
```

## User Flow Diagram

Draw.io source file:
- [docs/diagrams/user-flow.drawio](docs/diagrams/user-flow.drawio)

Mermaid view:

```mermaid
flowchart LR
	S([Start]) --> H[Browse Products + Filters]
	H --> P[Open Product Detail]
	P --> Q{Logged In?}
	Q -- No --> L[Login or Register]
	L --> C[Add or Update Cart]
	Q -- Yes --> C[Add or Update Cart]
	C --> K[Checkout + Shipping]
	K --> T[Payment Intent + Card Payment]
	T --> O[Order Created]
	O --> M[View My Orders]
```

## Project Structure

- `backend/` (legacy Express REST)
- `frontend/` (legacy React JS)
- `backend-nest/` (new NestJS GraphQL TypeScript backend)
- `frontend-ts/` (new React TypeScript frontend)
- `docs/diagrams/`

## Run the New Stack (Recommended)

### Backend (NestJS + GraphQL)
1. Open terminal in `backend-nest`
2. Install dependencies
   - `npm install`
3. Configure environment (already has starter `.env`)
4. Start server
   - `npm run start:dev`
5. GraphQL endpoint
   - `http://localhost:4000/graphql`

Note: If `MONGODB_URI` is not set, backend uses `mongodb-memory-server` for local in-memory database and auto-seeds products.

### Frontend (React TypeScript)
1. Open terminal in `frontend-ts`
2. Install dependencies
   - `npm install`
3. Start app
   - `npm start`
4. App URL
   - `http://localhost:3001`

## Run the Legacy Stack (Optional)

### Legacy Backend
1. Open terminal in `backend`
2. Install dependencies
   - `npm install`
3. Create `.env` from `.env.example`
4. Start server
   - `npm run dev`

### Legacy Frontend
1. Open terminal in `frontend`
2. Install dependencies
   - `npm install`
3. Start app
   - `npm start`

## Environment Variables

### New Backend (`backend-nest/.env`)
- `PORT` (default 4000)
- `MONGODB_URI` (optional when using in-memory DB)
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `STRIPE_SECRET_KEY`

### New Frontend (`frontend-ts/.env`)
- `PORT` (default 3001)
- `REACT_APP_GRAPHQL_URL` (default `http://localhost:4000/graphql`)

## Branch Note

The new NestJS + GraphQL + TypeScript implementation is available in branch:

- `feature/nest-graphql-typescript`

## Submission Note

Deliverables included:
- Full-stack implementation (legacy and new stack)
- High-level architecture diagram
- End-to-end user flow diagram
- Draw.io source files for mentor review