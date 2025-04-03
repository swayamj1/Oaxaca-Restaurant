# ARMS (Automated Restaurant Management System)

## Project Overview
ARMS is a comprehensive restaurant management system that enables efficient communication between customers and waiters. The system allows customers to request assistance, place orders, and make payments, while waiters can manage tables, respond to customer requests, and process orders.

## Architecture
- **Frontend**: React + Vite application
- **Backend**: Spring Boot REST API
- **Database**: PostgreSQL
- **Real-time Updates**: WebSocket (STOMP)

## Prerequisites
- **Java Development Kit (JDK)**: JDK 17 or higher
  - Verify with: `java -version`
- **Node.js and npm**: Node.js v16 or higher
  - Verify with: `node -v` and `npm -v`
- **PostgreSQL**: PostgreSQL 12 or higher running on port 5432
  - Verify with: `psql --version`

## Database Setup

### Option 1: Using Docker (Recommended for First-Time Setup)
The easiest way to set up the database is using Docker:

1. Make sure Docker is installed on your system
   - Verify with: `docker --version`

2. From the project root, run:
   ```bash
   cd TeamProject31/Oaxaca
   docker-compose up -d
   ```
   
3. The database will be automatically created with the correct name and schema.
   - The application will automatically populate the database with sample menu items
   - No additional setup is required

### Option 2: Manual PostgreSQL Setup

1. Create a PostgreSQL database named "Oaxaca Restaurant" (with space)
   ```sql
   CREATE DATABASE "Oaxaca Restaurant";
   ```

2. Configure PostgreSQL credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://127.0.0.1:5432/Oaxaca%20Restaurant
   spring.datasource.username=postgres
   spring.datasource.password=Nightfire007|
   ```

3. The application will automatically initialize:
   - Database schema (from SQL scripts)
   - Restaurant tables (from DataInitializer.java)
   - Menu items (from MenuDataInitializer.java - Mexican cuisine)

   No additional setup is required for sample data. When the application starts, it will check if menu items exist and add them if needed.

4. If you need a separate database instance to avoid conflicts with teammates:
   ```sql
   CREATE DATABASE "Oaxaca_Restaurant_YourName";
   ```
   Then update your `application.properties` with your database name:
   ```properties
   spring.datasource.url=jdbc:postgresql://127.0.0.1:5432/Oaxaca_Restaurant_YourName
   ```

## Step-by-Step Setup Guide

### 1. Clone the Repository
```bash
git clone https://gitlab.cim.rhul.ac.uk/TeamProject31/TeamProject31.git
cd TeamProject31
```

### 2. Start the Backend Server
```bash
cd Oaxaca/backend
./mvnw spring-boot:run
```
- If on Windows, use `mvnw.cmd` instead of `./mvnw`
- If permission issues occur, run: `chmod +x mvnw`

The backend should start on http://localhost:8080 with output similar to:
```
:: Spring Boot ::                (v3.2.2)
YYYY-MM-DDThh:mm:ss.sssZ  INFO ... : Started ArmsApplication in X.XXX seconds
```

### 3. Start the Frontend Server
In a new terminal:
```bash
cd TeamProject31/Oaxaca/frontend
npm install
npm run dev
```

The frontend should start on http://localhost:5173 with output similar to:
```
VITE vX.X.X ready in XXX ms
➜  Local:   http://localhost:5173/
```

## Accessing the Application
- **Customer Interface**: http://localhost:5173/customer
- **Waiter Interface**: http://localhost:5173/waiter
- **Kitchen Staff Interface**: http://localhost:5173/KitchenStaff
- **Manager Interface**: http://localhost:5173/manager

## Staff PIN Codes
To log in as a staff member, use one of the following PINs to access the different views:

| **Role**    | **PIN**  |
|------------|--------|
| **Kitchen**  | `1234` |
| **Waiter** | `4321` |
| **Manager** | `2468` |

## Accessing the Checkout by Stripe
- Ensure the application.properties (backend) has the correct secret key (sk_test_...).
- Rename the 'env.example' file (in the root of the frontend folder) to .env and confirm that it contains the correct publishable test key: VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51R3hqOQxkDRqyktrv2npyosnSfEdBidQJILJFoYs2Bt0JkW8BmYimDiDldPwx3D3ndf8nPrryXfNAxQGGVkn0kwK00NDr4hhAC.
- Without this in place, the checkout page will not load up.
- If you encounter issues, try testing in an Incognito window or clearing your browser cache, especially if you've had the page open for an extended period.
- Test Card info can be found here: https://docs.stripe.com/testing 
- Example test card (Visa): 
   Number: 4242424242424242
   CVC: Any 3 digits
   Date: Any future date

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running: `ps aux | grep postgres`
- Check database credentials match in `application.properties`
- Database name must be exactly "Oaxaca Restaurant" with the space

### Backend Startup Issues
- Ensure no other service is using port 8080: `lsof -i :8080`
- Check Java version compatibility: `java -version`
- Set JAVA_HOME environment variable correctly

### Frontend Issues
- If dependency errors occur:
  ```bash
  cd TeamProject31/Oaxaca/frontend
  rm -rf node_modules
  npm install
  ```
- Ensure backend is running before testing frontend features

## Project Structure
```
Oaxaca/
├── backend/                     # Spring Boot backend
│   ├── src/                     # Source files
│   │   └── main/
│   │       ├── java/           
│   │       │   └── com/example/arms/
│   │       │       ├── model/   # Domain models
│   │       │       ├── service/ # Business logic
│   │       │       ├── controller/ # REST endpoints
│   │       │       ├── repository/ # Data access
│   │       │       └── config/  # Application config
│   │       └── resources/       # Properties and SQL files
│   └── pom.xml                  # Maven configuration
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── assets/              # Static assets
│   │   └── styles/              # CSS styles
│   ├── package.json             # npm dependencies
│   └── vite.config.js           # Vite configuration
└── docs/                        # Project documentation
```

## Development
- Backend runs on port 8080
- Frontend runs on port 5173
- API requests are proxied through Vite dev server
- WebSocket enabled for real-time updates

## License
This project is proprietary and confidential. 