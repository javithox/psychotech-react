# Psychotech React

## Overview
Psychotech is an online store application built with React and Vite. The application showcases various tech products, allowing users to browse, log in, and register.

## Features
- **Responsive Design**: The application is designed to be responsive and user-friendly across devices.
- **Product Listings**: Users can view a list of available products with detailed information.
- **User Authentication**: Users can log in and register to manage their accounts.
- **Dynamic Routing**: The application uses React Router for seamless navigation between pages.

## Project Structure
```
psychotech-react
├── src
│   ├── assets
│   │   └── logo
│   │       └── logo.png
│   ├── components
│   │   ├── Header
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── Footer
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── ProductCard
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductCard.css
│   │   └── Hero
│   │       ├── Hero.jsx
│   │       └── Hero.css
│   ├── pages
│   │   ├── Home
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── Products
│   │   │   ├── Products.jsx
│   │   │   └── Products.css
│   │   ├── Login
│   │   │   ├── Login.jsx
│   │   │   └── Login.css
│   │   └── Register
│   │       ├── Register.jsx
│   │       └── Register.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd psychotech-react
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage
To start the development server, run:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the application.

## License
This project is licensed under the MIT License.