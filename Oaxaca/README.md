# ARMS (Automated Restaurant Management System)

## Project Overview
ARMS is a comprehensive restaurant management system that enables efficient communication between customers and waiters. The system allows customers to request assistance, place orders, and make payments, while waiters can manage tables, respond to customer requests, and process orders.

## Architecture
- **Frontend**: React + Vite application
- **Backend**: Spring Boot REST API
- **Database**: MongoDB
- **Real-time Updates**: WebSocket (STOMP)

## Quick Start
See detailed setup instructions in the [frontend README](frontend/README.md).

1. Start MongoDB
2. Start backend server:
   ```bash
   ./mvnw spring-boot:run
   ```
3. Start frontend development server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Project Structure
```
Oaxaca/
├── src/                        # Backend source files
│   └── main/
│       ├── java/
│       │   └── com/example/arms/
│       │       ├── model/      # Domain models
│       │       ├── service/    # Business logic
│       │       ├── controller/ # REST endpoints
│       │       ├── repository/ # Data access
│       │       └── config/     # Application config
│       └── resources/          # Application properties
├── frontend/                   # Frontend application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── assets/           # Static assets
│   │   └── styles/           # CSS styles
│   └── public/               # Public assets
└── pom.xml                    # Maven configuration
```

## Development
- Backend runs on port 8080
- Frontend runs on port 5173
- API requests are proxied through Vite dev server
- WebSocket enabled for real-time updates


## License
This project is proprietary and confidential. 