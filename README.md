
# ShopSphere – Full-Stack E-Commerce Platform

## Project Overview
ShopSphere is a full-stack e-commerce web application that allows customers to browse products, search and filter items, add products to a shopping cart, and place orders. It also provides an admin dashboard to manage products and customer orders.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Vite
- HTML and CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Main Features

### Customer Features
- Browse featured products.
- Search products by name.
- Filter products by category.
- Sort products by price.
- Add products to cart.
- Update product quantities and remove items.
- Cart data persistence using Local Storage.
- Checkout and place orders.
- Cash on Delivery option.

### Admin Features
- View customer orders.
- View order details.
- Update order status.
- Add new products.
- Delete products.
- View dashboard statistics.

## Database
MongoDB Atlas is used to store:
- Products
- Customer orders
- Customer and delivery information

## Project Setup

### 1. Clone or Download the Project
Open the project folder in Visual Studio Code.

### 2. Install Frontend Dependencies
Open a terminal in the main project folder and run:

```bash
npm install
```

### 3. Configure Backend
Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your own MongoDB connection string. Never share your actual database credentials.

### 4. Start Backend

From the server folder, run:

```bash
node server.js
```

### 5. Start Frontend

Open another terminal in the main project folder and run:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get one product |
| POST | /api/products | Add a product |
| DELETE | /api/products/:id | Delete a product |
| GET | /api/orders | Get all orders |
| POST | /api/orders | Place an order |
| PUT | /api/orders/:id/status | Update order status |

## Current Limitations
- Online payment gateway integration is not implemented.
- Cash on Delivery is currently supported.
- Admin authentication and authorization are not implemented.
- Shop My Look displays sample visual recommendations and is not AI-powered.
- Product images are stored as local frontend assets.
- Stock availability is checked during checkout, but stock is not automatically reduced after an order.
- Automated Playwright testing and production deployment are not implemented.

## Future Enhancements
- Integrate Razorpay payment gateway.
- Add secure admin login and authentication.
- Implement automatic inventory management.
- Integrate Cloudinary for product image storage.
- Add automated testing.
- Deploy the application online.

## Conclusion
ShopSphere demonstrates a full-stack e-commerce application using React, Node.js, Express.js, and MongoDB. It provides essential shopping and product/order management functionality.
