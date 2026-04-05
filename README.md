# React E-Commerce Application

## 📖 Project Overview
This project is a modern, responsive React-based front-end for an e-commerce platform. It provides a clean and intuitive user interface for browsing products, viewing product details, and user authentication. The application dynamically fetches product data and handles authentication using the [DummyJSON API](https://dummyjson.com/).

### Key Features
*   **User Authentication:** Secure login functionality simulating real-world authentication flows using the DummyJSON auth endpoints.
*   **Product Discovery:** A visually appealing home page featuring a promotional hero banner and a quick glance at featured products.
*   **Comprehensive Product Catalog:** A dedicated products page displaying a full grid of available items.
*   **Detailed Product Views:** In-depth product pages showcasing high-quality images, descriptions, pricing, and ratings.
*   **Responsive Design:** Fully responsive layout ensuring a seamless shopping experience across desktop, tablet, and mobile devices.
*   **Client-Side Routing:** Smooth, single-page application (SPA) navigation powered by React Router.

---

## 📂 Directory Structure

```text
Ecommerce/
├── package.json
├── package-lock.json
├── RUN_INSTRUCTIONS.md
├── README.md
├── eslint.config.js
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
└── src/
    ├── App.css
    ├── App.js
    ├── App.test.js
    ├── index.css
    ├── index.js
    ├── Login.css
    ├── reportWebVitals.js
    ├── setupTests.js
    ├── assests/                 # Static assets (images, logos)
    │   ├── ad.png
    │   ├── header-logo-group.png
    │   ├── icons.png
    │   ├── image 2.png
    │   └── User.png
    ├── components/              # Reusable UI components
    │   ├── Card.jsx
    │   ├── Hero.jsx
    │   ├── Login.jsx
    │   └── Navbar.jsx
    └── pages/                   # Route-level components
        ├── HomePage.jsx
        ├── Login.jsx
        ├── ProductDetails.jsx
        └── ProductsPage.jsx
```

---

## 🛠️ Technologies & Tools

*   **Core Framework:** React 19 (`react`, `react-dom`)
*   **Routing:** React Router v7 (`react-router-dom`)
*   **Styling & UI:** 
    *   Custom CSS (`App.css`, `Login.css`, `index.css`)
    *   Bootstrap 5 (`bootstrap`)
    *   Bootstrap Icons (`bootstrap-icons`, `react-bootstrap-icons`)
*   **Data Fetching:** Native JavaScript `fetch` API (connecting to DummyJSON)
*   **Build Tool:** Create React App (`react-scripts`)
*   **Testing:** Jest & React Testing Library

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have **Node.js** and **npm** (Node Package Manager) installed on your computer. You can download them from [nodejs.org](https://nodejs.org/).

### Installation & Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/Abdelrahman-Yasser-Zakaria/Ecommerce-App.git
   cd Ecommerce-App
   ```

2. **Install Dependencies:**
   Run the following command in the project root directory to install all required packages:
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   Launch the application locally by running:
   ```bash
   npm start
   ```
   *The application will automatically open in your default browser at `http://localhost:3000`.*

### Testing the Application

1. **Login:** Upon starting the app, you will be presented with the login screen. Use the following test credentials:
   *   **Username / Email:** `emilys`
   *   **Password:** `emilyspass`
2. **Navigation:** After logging in, you will be redirected to the Home page (`/home`).
3. **Browsing:** Click "See More" to view all products, or click on any individual product card to view its detailed page.
