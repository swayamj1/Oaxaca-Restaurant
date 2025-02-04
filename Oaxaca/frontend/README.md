# ARMS (Automated Restaurant Management System)

## Prerequisites
- Node.js (v16 or higher)
- Java JDK 17 or higher
- MongoDB (v4.4 or higher)
- Maven (included via wrapper)

## Setup Instructions

### 1. Database Setup
```bash
# Start MongoDB service
# On macOS with Homebrew:
brew services start mongodb-community

# On Windows:
# Start MongoDB service from Services
```

### 2. Backend Setup
```bash
# Navigate to project root
cd TeamProject31/Oaxaca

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
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```
The frontend development server will start on http://localhost:5173

## Development Notes
- Backend API endpoints are proxied through the Vite development server
- WebSocket connections are used for real-time updates
- MongoDB must be running before starting the backend server
- The backend server must be running before the frontend can make API calls

## Common Issues
1. If you see "ECONNREFUSED" errors in the frontend:
   - Ensure MongoDB is running
   - Ensure the backend server is running on port 8080
   - Check CORS configuration in SecurityConfig.java

2. If MongoDB fails to connect:
   - Verify MongoDB service is running
   - Check MongoDB connection string in application.properties

## Testing
```bash
# Run backend tests
./mvnw test

# Run frontend tests
cd frontend
npm test
```

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
