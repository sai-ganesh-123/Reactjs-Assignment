
# 🚀 User Authentication & Profile Management

This project is a web application built using **React** and **Tailwind CSS**, designed to provide a foundational structure for user authentication and profile management. It facilitates user account creation, login, profile viewing and updating, and secure logout.

## ✨ Features

 This application focuses on a streamlined user journey through four main pages, offering the following core functionalities:

### 🏠 User Flow & Page Interactions

*   **Home Page**:
    *   Serves as the application's initial entry point.
    *   Features two primary calls to action: **"Create Account"** and **"Login"**.

*   **Create Account / Sign Up Page**:
    *   Accessible by clicking the "Create Account" button on the Home Page .
    *   Allows new users to input their details for registration.
    *   Upon successful submission via the "Sign Up" button, the user is **automatically routed to their Profile Page** .

*   **Login Page**:
    *   Accessible by clicking the "Login" button on the Home Page.
    *   Provides a form for existing users to enter their credentials.
    *   Upon successful submission, the user is **moved into their Profile Page**.

*   **Profile Page**:
    *   This page is displayed immediately after a successful sign-up or login.
    *   It **displays user details** and offers functionality for the **user to change their profile icon**.
    *   Includes a **"Logout" button**, which, when clicked, **returns the user to the Home Page**.

## 🛠️ Tech Stack

This project leverages the following technologies, mirroring the frontend focus seen in parts of the "MERN Stack Doctor Appointment System":

### Frontend

*   **React JS**: A JavaScript library for building user interfaces.
*   **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.



*   **`assets/`**: This directory is designated for static assets such as images, icons, or fonts used throughout the application.
*   **`components/`**: Houses reusable React components:
    *   `auth.jsx`: Likely contains components or logic related to general authentication processes.
    *   `login.jsx`: Encapsulates the user login form component.
    *   `signup.jsx`: Contains the user registration (sign-up) form component.
*   **`pages/`**: Contains the primary page components of the application:
    *   `homepage.jsx`: Represents the main landing page.
    *   `profile.jsx`: The component for the user's personal profile page.

## 📦 Installation Guide

To set up and run the project locally, follow these steps. 

### Prerequisites

Ensure you have the following installed on your system:

*   **Node.js**: Includes npm (Node Package Manager).
*   **npm** or **Yarn**.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/sai-ganesh-123/Reactjs-Assignment.git
    ```
2.  **Navigate to the client directory**:
    ```bash
    cd Reactjs-Assignment/client
    ```
3.  **Install frontend dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```
4.  **Setup Tailwind CSS**:
    Install Tailwind CSS, PostCSS, and Autoprefixer:
    ```bash
    npm install -D tailwindcss postcss autoprefixer
    ```
    Initialise Tailwind CSS configuration:
    ```bash
    npx tailwindcss init -p
    ```
    This command will create `tailwind.config.js` and `postcss.config.js` files in your project root.

5.  **Configure `tailwind.config.js`**:
    Update your `tailwind.config.js` file to specify where Tailwind should look for class names. This is typically within your `src` directory.
    ```javascript
    // tailwind.config.js
    module.exports = {
      content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html",
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    };
    ```

6.  **Add Tailwind Directives to your CSS**:
    Include the Tailwind directives in your main CSS file (e.g., `src/index.css` or `src/App.css`).
    ```css
    /* src/index.css or src/App.css */
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ```

## ▶️ Usage

To run the application locally:

### Start the Frontend Application

Open your terminal, navigate to the `client` folder (which is `Reactjs-Assignment/client`), and run:

```bash
npm start
# or
yarn start
```

This command typically starts the development server and opens the application in your web browser, usually at `http://localhost:3000`. 


## 📂 Project Structure

The core application logic is organised within the `src` folder, adhering to a clear and maintainable structure:

```
Reactjs-Assignment/client/src/
├── assets/
│   └── (Contains static assets like images, icons, etc.)
├── components/
│   ├── auth.jsx
│   ├── login.jsx
│   └── signup.jsx
└── pages/
    ├── homepage.jsx
    └── profile.jsx
```
