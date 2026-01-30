# EventAce - College Event & Hackathon Information Platform

EventAce is a centralized platform designed to solve the problem of scattered event information across college campuses. It provides students with easy access to event schedules, venues, rules, registration deadlines, and coordinator contacts in a clean, organized, and responsive layout.

> **Problem Solved**: Students often miss important details about college events such as schedules, venues, rules, and registration deadlines due to scattered information across platforms. EventAce provides a centralized, easy-to-understand digital platform for all event information.

## 🎯 Core Features (Problem Statement Requirements)

### ✅ Centralized Event Information
- **Event Schedules**: Timeline view with countdown timers for registration deadlines
- **Venue Information**: Detailed location info with integrated Google Maps
- **Rules & Guidelines**: Clear presentation of eligibility criteria, event rules, and team requirements
- **Coordinator Contacts**: Easy-to-find contact cards with email and phone details
- **Registration Links**: Prominent registration CTAs with status indicators

### 💡 Additional Value-Added Features
- **Payment Integration**: Razorpay integration for paid hackathons and events
- **Team Formation**: Create and manage teams for hackathons
- **QR Code Attendance**: Secure event check-ins
- **Feedback System**: Post-event feedback collection
- **Event Analytics**: Insightful metrics for organizers
- **Multi-Role Support**: Student, Club Admin, and System Admin roles

## 🚀 Built With

<p align="center">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose"/>
  <img src="https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=white" alt="Razorpay"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
</p>

## ✨ Key Features

## ✨ Key Features

### 📅 Event Management
- **Comprehensive Event Details**: Title, description, type (Hackathon, Workshop, Seminar, etc.)
- **Event Schedule Timeline**: Hour-by-hour breakdown with live countdown timer
- **Venue Information**: 
  - Detailed address with building and room numbers
  - Integrated Google Maps with directions
  - Support for online, offline, and hybrid modes
- **Registration Management**:
  - Individual and team-based registration
  - Registration deadlines with live countdown
  - Payment integration for paid events (Razorpay)
  - Registration limit tracking

### 📋 Rules & Information Display
- **Eligibility Criteria**: Clear presentation of who can participate
- **Event Rules**: Numbered list of guidelines and regulations
- **Team Requirements**: Team size limits and formation guidelines
- **Skills Assessment**: Information on what will be evaluated
- **Prize Pool**: Highlighted reward information

### 👥 Coordinator & Contact Management
- **Coordinator Cards**: 
  - Name, role, and photo
  - Direct email and phone links
  - Multiple coordinators support
- **Event Creator Info**: Clear attribution of who organized the event
- **Contact Privacy**: Option to hide contact information if needed

### 🎨 User Experience
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark/Light Mode**: Toggle between themes for comfort
- **Tab Navigation**: Organized sections (Overview, Schedule, Venue, Rules, Coordinators, Feedback)
- **Event Sharing**: Share events via WhatsApp, email, or social media
- **Search & Filter**: Find events by type, category, or date

### 🔐 Role-Based Access
- **Students**: Browse events, register, join teams, provide feedback
- **Club Admins**: Create and manage events for their clubs
- **System Admins**: Full platform management and analytics

### 📊 Analytics & Insights
- **Event Statistics**: Views, registrations, attendance tracking
- **Feedback Analysis**: Star ratings and written reviews
- **Registration Trends**: Visual charts for organizers
- **Attendance Verification**: QR code-based check-in system

## Tech Stack

| Frontend                                                                                                     | Backend                                                                                                      |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| [React](https://reactjs.org/)                                                                                | [Node.js](https://nodejs.org/)                                                                               |
| [Vite](https://vitejs.dev/)                                                                                  | [Express.js](https://expressjs.com/)                                                                         |
| [React Router](https://reactrouter.com/)                                                                     | [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)                                 |
| [Tailwind CSS](https://tailwindcss.com/)                                                                     | [JWT](https://jwt.io/) for Authentication                                                                    |
| [Axios](https://axios-http.com/)                                                                             | [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js) for Password Hashing                                       |
| [Lucide React](https://lucide.dev/) for icons                                                                | [Nodemailer](https://nodemailer.com/) for Email Services (OTP, Invitations)                                  |
| [Recharts](https://recharts.org/) & [Chart.js](https://www.chartjs.org/) for data visualization              | [Faker.js](https://fakerjs.dev/) for database seeding                                                        |
| [Framer Motion](https://www.framer.com/motion/) for animations                                               | [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), [Dotenv](https://www.npmjs.com/package/dotenv) |
                                                                                                                                                                            

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v20.16.0 or higher recommended)
-   [npm](https://www.npmjs.com/)
-   [MongoDB](https://www.mongodb.com/try/download/community) (or a MongoDB Atlas account)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/sarafkushagra/Glubs.git
    cd Glubs
    ```

2.  **Setup the Backend:**
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` directory and add the following environment variables:
    ```env
    MONGO_URL=your_mongodb_connection_string
    PORT=3000
    JWT_SECRET=your_jwt_secret_key
    JWT_EXPIRES_IN=90d
    JWT_COOKIE_EXPIRES_IN=90

    # Email credentials for Nodemailer (e.g., Gmail)
    EMAIL_USER=your_email@gmail.com
    EMAIL_PASSWORD=your_email_app_password
    ```

3.  **Setup the Frontend:**
    ```bash
    cd ../frontend
    npm install
    ```
    Create a `.env` file in the `frontend` directory and add the backend URL:
    ```env
    VITE_API_BASE_URL=http://localhost:3000
    ```

### Database Seeding (Optional)

To populate the database with dummy data for testing, run the following command from the root directory:

```bash
node backend/init.js
```

### Running the Application

1.  **Start the Backend Server:**
    ```bash
    cd backend
    npm run dev
    ```
    The backend server will be running on `http://localhost:3000`.

2.  **Start the Frontend Development Server:**
    Open a new terminal window.
    ```bash
    cd frontend
    npm run dev
    ```
    The frontend application will be available at `http://localhost:5173`.

## Project Structure

The repository is a monorepo containing the `frontend` and `backend` services.

### Backend Structure

The backend follows a modified MVC (Model-View-Controller) architecture for separation of concerns and maintainability.

```
backend/
├── controllers/    # Handles request logic (auth, events, users, etc.)
├── middlewares/    # Custom middlewares (e.g., isAuthenticated, restrictTo)
├── routers/        # Defines API routes for different resources
├── schema/         # Mongoose schemas for database models
└── utils/          # Utility functions (error handling, email sending, etc.)
```

### Frontend Structure

The frontend is built with React and Vite, organized by feature-based components.

```
frontend/src/
├── App.jsx         # Main application component
├── main.jsx        # Entry point with Router and Context providers
└── components/
    ├── AuthCard/   # Authentication components (Login, Signup, Verify)
    ├── Clubs/      # Components for club management
    ├── Context/    # React Context for theme and user state (Zustand)
    ├── DashBoard/  # Admin dashboard components
    ├── Events/     # Event-related components (details, feedback, sharing)
    ├── Features/   # High-level feature pages and analytics visualizations
    ├── Hosts/      # Components for event organizers
    ├── Pages/      # Core pages (Home, About, Navbar, Footer)
    ├── QR/         # QR code generator and scanner components
    └── ui/         # Reusable basic UI components (Button, Card, Input)
