# Employee Management Application - Backend

Spring Boot REST API for Employee Management System. Provides CRUD operations with validation, error handling, and H2 database persistence.

## Technologies

- **Framework:** Spring Boot 3.2.0
- **Java Version:** 17
- **Database:** H2 (file-based)
- **Build Tool:** Maven 3.9+
- **Testing:** JUnit 5, Mockito, Rest Assured

## Project Structure

```
backend/
├── pom.xml
├── README.md
├── src/
│   ├── main/
│   │   ├── java/com/empman/
│   │   │   ├── EmployeeManagementApplication.java (Main entry point)
│   │   │   ├── controller/
│   │   │   │   └── EmployeeController.java
│   │   │   ├── service/
│   │   │   │   └── EmployeeService.java
│   │   │   ├── repository/
│   │   │   │   └── EmployeeRepository.java
│   │   │   ├── entity/
│   │   │   │   └── Employee.java
│   │   │   ├── dto/
│   │   │   │   ├── EmployeeDTO.java
│   │   │   │   └── ErrorResponse.java
│   │   │   ├── exception/
│   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   ├── EmployeeNotFoundException.java
│   │   │   │   └── EmailAlreadyExistsException.java
│   │   │   └── validator/
│   │   │       └── EmployeeValidator.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│       ├── java/com/empman/
│       │   ├── service/
│       │   │   └── EmployeeServiceTest.java
│       │   ├── controller/
│       │   │   └── EmployeeControllerTest.java
│       │   ├── validator/
│       │   │   └── EmployeeValidatorTest.java
│       │   └── integration/
│       │       └── EmployeeServiceIntegrationTest.java
│       └── resources/
│           └── application-test.properties
```

## Prerequisites

- Java 17 or higher
- Maven 3.9 or higher
- Git

## Installation & Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

## Running the Application

### Start the Backend Server

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### H2 Database Console

Access the H2 console at: `http://localhost:8080/h2-console`

**Connection Details:**
- JDBC URL: `jdbc:h2:file:./data/empman`
- Username: `sa`
- Password: (leave empty)

## API Endpoints

Base URL: `http://localhost:8080/api/employees`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/employees` | Create a new employee |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

### Request/Response Examples

**Create Employee (POST)**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 50000
}
```

**Response (201 Created)**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 50000
}
```

## Running Tests

### Run All Tests

```bash
mvn test
```

### Run Specific Test Class

```bash
mvn test -Dtest=EmployeeServiceTest
```

### Generate Test Coverage Report

```bash
mvn test jacoco:report
```

Coverage report will be generated at: `target/site/jacoco/index.html`

### Test Coverage

- **EmployeeServiceTest.java** - 45+ test cases covering CRUD operations
- **EmployeeControllerTest.java** - 35+ test cases covering REST endpoints
- **EmployeeValidatorTest.java** - 25+ test cases covering validation logic
- **EmployeeServiceIntegrationTest.java** - 20+ test cases covering database persistence

**Target Coverage:** 80%+

## Building for Production

```bash
mvn clean package
```

The JAR file will be created at: `target/employee-management-1.0.0.jar`

### Run the JAR

```bash
java -jar target/employee-management-1.0.0.jar
```

## Configuration

### application.properties

Key configuration properties:

```properties
# Server
server.port=8080

# Database
spring.datasource.url=jdbc:h2:file:./data/empman
spring.jpa.hibernate.ddl-auto=create-drop

# Logging
logging.level.com.empman=DEBUG
```

## Error Handling

The API returns standardized error responses:

**404 Not Found**
```json
{
  "status": 404,
  "message": "Employee with ID 99 not found",
  "error": "Employee Not Found",
  "timestamp": "2026-08-16T10:30:00",
  "path": "/api/employees/99"
}
```

**409 Conflict (Email Already Exists)**
```json
{
  "status": 409,
  "message": "An employee with email 'john@example.com' already exists",
  "error": "Email Already Exists",
  "timestamp": "2026-08-16T10:30:00",
  "path": "/api/employees"
}
```

**400 Bad Request (Validation Error)**
```json
{
  "status": 400,
  "message": "Validation failed",
  "errors": {
    "name": "Employee name is required",
    "salary": "Salary must be a positive number"
  },
  "timestamp": "2026-08-16T10:30:00",
  "path": "/api/employees"
}
```

## CORS Configuration

CORS is enabled for frontend at `http://localhost:3000`. Configure in `EmployeeController.java`:

```java
@CrossOrigin(origins = "http://localhost:3000", allowedHeaders = "*")
```

## Database Schema

**EMPLOYEES Table:**
```sql
CREATE TABLE employees (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  department VARCHAR(50) NOT NULL,
  salary DOUBLE NOT NULL,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
```

## Troubleshooting

**Port 8080 already in use:**
```bash
mvn spring-boot:run -Dserver.port=9090
```

**H2 database file locked:**
Delete the database file and restart:
```bash
rm -rf data/empman.mv.db
mvn spring-boot:run
```

## Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Documentation](https://spring.io/projects/spring-data-jpa)
- [H2 Database Documentation](https://www.h2database.com/)
- [JUnit 5 Documentation](https://junit.org/junit5/docs/current/user-guide/)

## License

This project is part of the Employee Management Application GHC initiative.
