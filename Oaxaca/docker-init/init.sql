-- Create the Oaxaca Restaurant database
CREATE DATABASE "Oaxaca Restaurant";

-- Connect to the newly created database
\c "Oaxaca Restaurant"

-- Import schema and sample data via Docker when container starts
-- The application will execute the SQL scripts when it connects 