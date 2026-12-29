# Fake Store App

A responsive e-commerce application built with **React, TypeScript, Redux Toolkit, and Fake Store API**. The application allows users to browse products, view product details, manage their shopping cart, and access protected account pages. It also includes an admin interface for product management.

## Features

### Product Management

- Fetch and display products from Fake Store API.
- Browse products by category.
- Sort products by price.
- View detailed product information.
- Create new products.
- Update existing products.
- Delete products.
- Validate product forms using Zod.

### Authentication and User Profile

- User login functionality.
- Protected routes.
- User profile page.
- Logout functionality.

### Shopping Cart

- View shopping cart items.
- Add products to the cart.
- Update product quantities.
- Remove products from the cart.

### Admin Features

- Access the protected Admin Products page.
- Add new products.
- Edit existing products.
- Delete products.
- Validate product information before submission.

## Technologies Used

| Technology      | Purpose                               |
| --------------- | ------------------------------------- |
| React 19        | User interface                        |
| TypeScript      | Type safety                           |
| Vite            | Development and build tool            |
| Redux Toolkit   | Global state management               |
| React Redux     | React and Redux integration           |
| React Router    | Application routing                   |
| Zod             | Data and form validation              |
| React Hook Form | Form management dependency            |
| Lucide React    | Icons                                 |
| Tailwind CSS    | CSS utility framework                 |
| Fake Store API  | Product, authentication, and cart API |

## Project Structure

```text
fake-store-app/
├── public/
├── src/
│   ├── api/
│   │   ├── auth.ts
│   │   ├── cart.ts
│   │   ├── products.ts
│   │   └── users.ts
│   ├── app/
│   │   └── store.ts
│   ├── assets/
│   ├── components/
│   │   ├── ErrorMessage.tsx
│   │   ├── Loader.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/
│   │   ├── AdminProductsPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── ProductsPage.tsx
│   │   └── ProfilePage.tsx
│   ├── schemas/
│   │   ├── auth.ts
│   │   ├── cart.ts
│   │   ├── product.ts
│   │   └── user.ts
│   ├── store/
│   │   ├── authSlice.ts
│   │   ├── cartSlice.ts
│   │   ├── hooks.ts
│   │   └── productsSlice.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SagheerAbbas041/fake-store-app.git
```

### 2. Open the project directory

```bash
cd fake-store-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Available Scripts

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server                 |
| `npm run build`        | Check TypeScript and create production build |
| `npm run lint`         | Run ESLint                                   |
| `npm run preview`      | Preview the production build                 |
| `npm run format`       | Format project files using Prettier          |
| `npm run format:check` | Check code formatting                        |

## API

This project uses [Fake Store API](https://fakestoreapi.com/) for product, authentication, and shopping cart operations.

**Note:** Fake Store API simulates product creation, updates, and deletion. These changes are not permanently stored by the API. Locally managed product changes are maintained in Redux state during the current application session.

## Screenshots

### 1. Products Page

![Products Page](screenshots/products-page.png)

### 2. Product Details Page

![Product Details Page](screenshots/product-details.png)

### 3. Shopping Cart Page

![Shopping Cart Page](screenshots/cart-page.png)

### 4. Admin Products Page

![Admin Products Page](screenshots/admin-products.png)

## Author

**Sagheer Abbas**

GitHub: [SagheerAbbas041](https://github.com/SagheerAbbas041)

Repository: [Fake Store App](https://github.com/SagheerAbbas041/fake-store-app)

---

Built with React, TypeScript, and Redux Toolkit.
