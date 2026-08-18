# E-commerce Platform Assignment

This project is a full-stack e-commerce platform where customers can browse products, manage a cart, and place orders, while admins can manage products and monitor all orders.

## Implemented Features

### User Roles
- Admin:
	- Add, edit, and delete products.
	- View all customer orders.
	- Update order status.
- Customer:
	- Browse products.
	- Search and filter products by category/price.
	- Add, update, and remove items in cart.
	- Place orders and view own order history.

### Product Features
- Product listing with category, title, price, stock, and image.
- Search by product title.
- Filters:
	- Category
	- Min price
	- Max price
- Sorting:
	- Latest
	- Price low to high
	- Price high to low

### Shopping Cart
- Add products to cart.
- Increase/decrease quantity.
- Remove cart item.
- Auto-calculate cart subtotal and total.

### Orders
- Checkout flow converts cart items into an order.
- Orders store:
	- Purchased items snapshot
	- User reference
	- Shipping address
	- Payment status
	- Order status

### Bonus: Payment Integration
- Stripe Payment Intent integration included.
- Card payment from frontend using Stripe Elements.

## Tech Stack

### Frontend
- React
- Redux Toolkit
- React Router
- Axios
- Stripe React SDK

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT authentication
- bcryptjs password hashing
- Stripe API

## High-Level Architecture Diagram

Draw.io source file:
- [docs/diagrams/high-level-architecture.drawio](docs/diagrams/high-level-architecture.drawio)

Mermaid view:

```mermaid
graph LR
	A[Frontend React + Redux + Router] -->|Axios HTTP| B[Backend Express API]
	B --> C[(MongoDB)]
	B --> D[Stripe Payment Gateway]

	B --> B1[Auth Routes + JWT Middleware]
	B --> B2[Product Routes + Admin Guard]
	B --> B3[Cart Routes + User Guard]
	B --> B4[Order Routes + User/Admin Guard]
	B --> B5[Payment Routes + Stripe Controller]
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
	L --> C[Add/Update Cart]
	Q -- Yes --> C[Add/Update Cart]
	C --> K[Checkout + Shipping]
	K --> T[Stripe Card Payment]
	T --> O[Order Created]
	O --> M[View My Orders]
```

## Project Structure

- `backend/`
	- `controllers/`
	- `middleware/`
	- `models/`
	- `routes/`
	- `server.js`
- `frontend/`
	- `src/components/`
	- `src/pages/`
	- `src/redux/`
	- `src/services/`

## How to Run

### Backend
1. Go to `backend` folder.
2. Create `.env` file from `.env.example`.
3. Install dependencies:
	 - `npm install`
4. Start server:
	 - `npm run dev`

### Frontend
1. Go to `frontend` folder.
2. Install dependencies:
	 - `npm install`
3. Start app:
	 - `npm start`

## Environment Variables

Backend `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`
- `PORT`

Frontend `.env`:
- `REACT_APP_API_URL` (optional, defaults to `http://localhost:5000/api`)
- `REACT_APP_STRIPE_PUBLISHABLE_KEY`

## Submission Note

The assignment now includes:
- Complete backend + frontend implementation.
- High-level architecture diagram.
- End-to-end user flow diagram.
- Draw.io source attachments for mentor review.