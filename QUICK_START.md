# Quick Start Guide - Employee Management Application

Get the Employee Management Application running in 5 minutes!

## Prerequisites

- ✅ Java 17+ installed
- ✅ Maven 3.9+ installed
- ✅ Node.js 16+ installed
- ✅ npm 8+ installed
- ✅ Git installed

## 1. Clone or Navigate to Repository

```bash
cd empman-ghc-new
```

## 2. Start Backend (Terminal 1)

### Build Backend
```bash
cd backend
mvn clean install
```

### Run Backend
```bash
mvn spring-boot:run
```

**Expected Output:**
```
Tomcat started on port(s): 8080 (http)
Started EmployeeManagementApplication
```

✅ Backend ready at: `http://localhost:8080/api/employees`

## 3. Start Frontend (Terminal 2)

### Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Run Frontend Development Server
```bash
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view employee-management-frontend in the browser.
  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

✅ Frontend ready at: `http://localhost:3000`

## 4. Access the Application

Open your browser and navigate to: **`http://localhost:3000`**

You should see the Employee Management System home page.

## 5. Try the Features

### Add Employee
1. Click "Add New Employee" button
2. Fill in the form:
   - Name: John Doe
   - Email: john.doe@example.com
   - Department: Engineering
   - Salary: 50000
3. Click "Save Employee"
4. Success message appears!

### View Employees
1. Click "View Employees" or navigate to `/employees`
2. See the list of all employees in a table

### Edit Employee
1. On the employees list, click "Edit" button for any employee
2. Modify the details
3. Click "Save Employee"

### Delete Employee
1. On the employees list, click "Delete" button
2. Confirm the deletion
3. Employee is removed from the list

## 6. Database Access

Access the H2 database console:

**URL:** `http://localhost:8080/h2-console`

**Connection Details:**
- JDBC URL: `jdbc:h2:file:./data/empman`
- Username: `sa`
- Password: (leave empty)
- Driver: `org.h2.Driver`

## 7. Run Tests

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test -- --coverage
```

### E2E Tests (requires both apps running)
```bash
cd frontend
npx playwright test
```

## 8. Build for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/employee-management-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
```

Production build created in `frontend/build/` directory.

## 9. API Endpoints Quick Reference

**Base URL:** `http://localhost:8080/api/employees`

```bash
# Get all employees
curl http://localhost:8080/api/employees

# Create employee
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","department":"Eng","salary":50000}'

# Get employee by ID
curl http://localhost:8080/api/employees/1

# Update employee
curl -X PUT http://localhost:8080/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","department":"HR","salary":55000}'

# Delete employee
curl -X DELETE http://localhost:8080/api/employees/1
```

## 10. Common Issues & Solutions

### Port 8080 Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Use different port
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=9090"
```

### Port 3000 Already in Use
```bash
PORT=3001 npm start
```

### Backend Connection Refused (Frontend Error)
- Ensure backend is running on port 8080
- Check firewall settings
- Verify CORS configuration

### Tests Failing
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install

cd ../backend
mvn clean install
```

### Database File Locked
```bash
rm -rf data/empman.mv.db
rm -rf data/empman.trace.db
mvn spring-boot:run
```

## 11. Project Structure

```
empman-ghc-new/
├── backend/                    # Spring Boot REST API
│   ├── pom.xml
│   ├── src/main/java/
│   ├── src/test/java/
│   └── README.md
├── frontend/                   # React SPA
│   ├── package.json
│   ├── src/
│   ├── public/
│   └── README.md
├── docs/                       # Documentation
│   ├── requirements.md
│   ├── architecture.md
│   ├── design-review.md
│   ├── impl-plan.md
│   └── test-report.md
└── README.md
```

## 12. Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18.2.0 |
| Backend | Spring Boot 3.2.0 |
| Database | H2 Database |
| Build Backend | Maven 3.9 |
| Build Frontend | npm/webpack |
| Testing | JUnit 5, Jest, Playwright |

## 13. File Locations

| Component | File |
|-----------|------|
| API Base | http://localhost:8080 |
| Frontend | http://localhost:3000 |
| Database | `./data/empman.mv.db` |
| H2 Console | http://localhost:8080/h2-console |
| Backend Logs | Console output |
| Frontend Logs | Browser console (F12) |

## 14. Next Steps

After running the application:

1. ✅ Explore all features
2. ✅ Run the test suites
3. ✅ Check the test report: `docs/test-report.md`
4. ✅ Review API documentation
5. ✅ Check logs for any issues
6. ✅ Try different workflows
7. ✅ Test error scenarios

## 15. Documentation

For more detailed information, see:

- **Requirements:** [docs/requirements.md](../docs/requirements.md)
- **Architecture:** [docs/architecture.md](../docs/architecture.md)
- **Design Review:** [docs/design-review.md](../docs/design-review.md)
- **Implementation Plan:** [docs/impl-plan.md](../docs/impl-plan.md)
- **Test Report:** [docs/test-report.md](../docs/test-report.md)
- **Backend README:** [backend/README.md](../backend/README.md)
- **Frontend README:** [frontend/README.md](../frontend/README.md)

## 16. Support

For issues or questions:

1. Check the troubleshooting section above
2. Review the documentation files
3. Check application logs
4. Review test cases for usage examples

---

**Happy Coding! 🚀**

Employee Management Application v1.0.0
