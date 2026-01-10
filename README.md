# MERN Quiz Application

A full-stack Quiz Application built for the Causal Funnel Software Engineer Intern Assignment. This application features a robust backend for handling quiz data and results, and a responsive, animated frontend for an engaging user experience.

## Tech Stack

* **Frontend:** React (Vite), Tailwind CSS, Lucide React (Icons), React Router DOM
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **State Management:** React Context API

## Features

* **User Authentication:** Simple email-based entry.
* **Dynamic Quiz:** Fetches 15 random questions from the Open Trivia DB API via the backend.
* **Timer System:** 30-minute countdown with auto-submission logic.
* **Navigation:** Overview panel to jump between questions; tracks visited/answered status.
* **Responsive UI:** Fully adapts to mobile, tablet, and desktop screens.
* **Animations:** Smooth fade transitions between questions.
* **Detailed Report:** Comprehensive score breakdown showing user answers vs. correct answers.

## Setup Instructions

### Prerequisites
* Node.js installed
* MongoDB installed locally or a MongoDB Atlas connection string

### 1. Backend Setup
1.  Navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` folder and add your MongoDB connection string:
    ```env
    PORT=5000
    MONGODB_URI=your_mongodb_connection_string_here
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```
    * Server runs on `http://localhost:5000`

### 2. Frontend Setup
1.  Open a new terminal and navigate to the frontend:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173` in your browser.

## Approach & Assumptions

* **Architecture:** Separation of concerns was prioritized. The backend acts as a proxy for the external API to handle any potential secret keys or data transformation in the future.
* **State:** Used `QuizContext` to avoid prop-drilling. This keeps the state (timer, answers, score) persistent even if the user navigates between internal routes.
* **Security:** HTML entities returned by the API (e.g., `&quot;`) are decoded on the client side for proper rendering.
* **Race Conditions:** Implemented loading states to prevent the quiz from mounting before data is fetched.

## Bonus Requirements Implemented
* [x] Responsive Design (Mobile/Desktop)
* [x] Smooth Animations (CSS fade-ins)
* [x] Browser Compatibility