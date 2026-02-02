# Money Manager Web Application

A professional personal finance management tool built with React, Node.js, and MongoDB.

## Features

- **Dashboard**: Real-time visualization of Income vs Expenditure (Weekly, Monthly, Yearly).
- **Transaction Management**: Add Income, Expenses, and Transfers between accounts.
- **Divisions**: Support for 'Office' and 'Personal' budgeting.
- **Filtering**: Filter by date range, category, and division.
- **Edit Lock**: Transactions can only be edited within 12 hours of creation for data integrity.
- **Responsive Design**: Premium dark-mode UI with glassmorphism effects.

## Tech Stack

- **Frontend**: React.js, Tailwind CSS, Lucide Icons, Chart.js
- **Backend**: Node.js, Express, MongoDB (Mongoose)

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (Local or Atlas)

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env` with your MongoDB URI (Atlas or Local):
   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```
4. Seed sample data:
   ```bash
   npm run seed
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```

## Design Aesthetics

The application features a modern, premium design:
- **Glassmorphism**: Translucent cards with blur effects.
- **Rich Color Palette**: Deep slates combined with vibrant emeralds and indigos.
- **Dynamic Charts**: Interactive bars and doughnuts for financial analysis.
- **Micro-animations**: Smooth transitions and hover effects.
## Deployment on Render

### 1. Deploy the Backend (Web Service)
1.  Go to [Render.com](https://render.com/) and create a new **Web Service**.
2.  Connect your GitHub repository.
3.  Set the following:
    *   **Name**: `money-manager-api`
    *   **Root Directory**: `backend`
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
4.  In the **Environment** tab, add:
    *   `MONGODB_URI`: *Your MongoDB Atlas connection string*
    *   `NODE_ENV`: `production`
5.  Wait for the deploy to finish and copy your **Backend URL** (e.g., `https://money-manager-api.onrender.com`).

### 2. Deploy the Frontend (Static Site)
1.  On Render, create a new **Static Site**.
2.  Connect the same GitHub repository.
3.  Set the following:
    *   **Name**: `money-manager-app`
    *   **Root Directory**: `frontend`
    *   **Build Command**: `npm install; npm run build`
    *   **Publish Directory**: `dist`
4.  In the **Environment** tab, add:
    *   `VITE_API_URL`: `https://your-backend-url.onrender.com/api` (Replace with your actual backend URL)
5.  In the **Redirects/Rewrites** tab:
    *   Source: `/*`
    *   Destination: `/index.html`
    *   Action: `Rewrite`
6.  Deploy! Your app will be live at `https://money-manager-app.onrender.com`.
