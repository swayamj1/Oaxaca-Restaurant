# ARMS (Automated Restaurant Management System) - Frontend

## Prerequisites
- Node.js (v16 or higher)
- Java JDK 17 or higher
- PostgreSQL (v12 or higher)
- Maven (included via wrapper)

## Setup Instructions

### 1. Database Setup
```bash
# Start PostgreSQL service
# On macOS:
brew services start postgresql

# On Windows:
# Start PostgreSQL service from Services

# Create database (using psql)
psql -U postgres
CREATE DATABASE "Oaxaca Restaurant";
\q
```

# The application will automatically populate the database with sample menu items when it starts

### 2. Backend Setup
```bash
# Navigate to backend directory
cd TeamProject31/Oaxaca/backend

# Run the Spring Boot application using Maven wrapper
# On macOS/Linux:
./mvnw spring-boot:run

# On Windows:
mvnw.cmd spring-boot:run
```
The backend server will start on http://localhost:8080

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd TeamProject31/Oaxaca/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```
The frontend development server will start on http://localhost:5173

## Application Access
- **Customer Interface**: http://localhost:5173/customer
- **Waiter Interface**: http://localhost:5173/waiter
- **Kitchen Staff Interface**: http://localhost:5173/KitchenStaff

## Development Notes
- Backend API endpoints are proxied through the Vite development server
- WebSocket connections are used for real-time updates
- PostgreSQL must be running before starting the backend server
- The backend server must be running before the frontend can make API calls

## Common Issues
1. If you see "ECONNREFUSED" errors in the frontend:
   - Ensure PostgreSQL is running
   - Ensure the backend server is running on port 8080
   - Check CORS configuration in SecurityConfig.java

2. If PostgreSQL fails to connect:
   - Verify PostgreSQL service is running
   - Check database credentials in application.properties
   - Ensure the database name is exactly "Oaxaca Restaurant" (with space)

3. If you encounter dependency issues in the frontend:
   ```bash
   rm -rf node_modules
   npm install
   ```

## Testing
```bash
# Run backend tests
cd TeamProject31/Oaxaca/backend
./mvnw test

# Run frontend tests
cd TeamProject31/Oaxaca/frontend
npm test
```

## Technology Stack
- **Frontend**: React 18 with Vite
- **UI Library**: Material UI
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Real-time Communication**: STOMP WebSockets

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
