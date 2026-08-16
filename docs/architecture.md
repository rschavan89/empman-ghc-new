# Architecture Document - Employee Management Application GHC

**Document ID:** empman-ghc-arch-001  
**Created:** 2026-08-16  
**Status:** Approved  
**Based On:** Requirements Document (empman-ghc-req-001)  

---

## 1. Executive Summary

This document describes the system architecture for the Employee Management Application (GHC). The application follows a three-tier architecture with:
- **Frontend:** React single-page application (SPA)
- **Backend:** Spring Boot REST API server
- **Database:** H2 relational database

The architecture emphasizes simplicity, maintainability, and adherence to industry best practices for web application development.

---

## 2. Architectural Overview

### 2.1 System Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        Browser["Web Browser<br/>Chrome/Firefox/Safari"]
        React["React SPA<br/>- Components<br/>- State Management<br/>- API Client"]
    end
    
    subgraph "API Layer"
        Gateway["Spring Boot Server<br/>Port 8080"]
        Controller["REST Controllers<br/>Employee Endpoint"]
        Service["Business Logic<br/>Employee Service"]
        Validator["Validation<br/>Email Uniqueness"]
    end
    
    subgraph "Data Layer"
        JPA["JPA/Hibernate<br/>ORM"]
        H2["H2 Database<br/>file-based or in-memory"]
    end
    
    Browser -->|HTTP/HTTPS| React
    React -->|REST API<br/>JSON| Gateway
    Gateway --> Controller
    Controller --> Service
    Service --> Validator
    Service --> JPA
    JPA --> H2
    
    style Browser fill:#e1f5ff
    style React fill:#e1f5ff
    style Gateway fill:#fff3e0
    style Controller fill:#fff3e0
    style Service fill:#fff3e0
    style Validator fill:#fff3e0
    style JPA fill:#f3e5f5
    style H2 fill:#f3e5f5
```

### 2.2 High-Level Architecture Layers

| Layer | Component | Technology | Responsibility |
|-------|-----------|-----------|-----------------|
| **Presentation** | React SPA | React 17+ | User interface, form handling, state management |
| **API Gateway** | Spring Boot | Spring Framework | HTTP request routing, CORS, error handling |
| **Service** | Business Logic | Spring Service | Employee CRUD logic, validation, business rules |
| **Data Access** | JPA/Hibernate | Spring Data JPA | Database persistence, query execution |
| **Database** | Data Store | H2 Database | Employee records, data persistence |

---

## 3. Frontend Architecture

### 3.1 React Application Structure

```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Employee/
│   │   │   ├── EmployeeList.jsx      # Display all employees
│   │   │   ├── EmployeeForm.jsx      # Add/Edit form
│   │   │   ├── EmployeeCard.jsx      # Individual employee display (optional)
│   │   │   └── EmployeeActions.jsx   # Edit/Delete buttons
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── UI/
│   │   │   ├── Alert.jsx            # Success/Error messages
│   │   │   ├── Modal.jsx            # Confirmation dialogs
│   │   │   └── LoadingSpinner.jsx
│   │   └── App.jsx                  # Main app component
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── EmployeeListPage.jsx
│   │   ├── AddEmployeePage.jsx
│   │   └── EditEmployeePage.jsx
│   ├── services/
│   │   └── employeeService.js       # API client for backend
│   ├── hooks/
│   │   ├── useEmployees.js          # Custom hook for employee data
│   │   └── useForm.js               # Custom hook for form handling
│   ├── utils/
│   │   ├── validation.js            # Client-side validation
│   │   ├── formatting.js            # Data formatting helpers
│   │   └── constants.js             # App constants
│   ├── styles/
│   │   ├── index.css
│   │   ├── components.css
│   │   └── pages.css
│   └── index.js                     # Entry point
├── package.json
└── README.md
```

### 3.2 Frontend Component Hierarchy

```mermaid
graph TD
    App["App.jsx<br/>Main Component"]
    
    App -->|Route: /<br/>Render| HomePage["HomePage<br/>- Welcome message<br/>- Navigation links"]
    App -->|Route: /employees<br/>Render| EmpListPage["EmployeeListPage<br/>- Fetch employees<br/>- Display list"]
    App -->|Route: /add<br/>Render| AddEmpPage["AddEmployeePage<br/>- New form<br/>- Submit logic"]
    App -->|Route: /edit/:id<br/>Render| EditEmpPage["EditEmployeePage<br/>- Load employee<br/>- Edit form"]
    
    EmpListPage --> EmpList["EmployeeList<br/>- Filter/Sort<br/>- List rendering"]
    EmpList --> EmpCard["EmployeeCard<br/>- Employee display"]
    EmpList --> EmpActions["EmployeeActions<br/>- Edit/Delete buttons"]
    
    AddEmpPage --> EmpForm["EmployeeForm<br/>- Input fields<br/>- Validation<br/>- Submit"]
    EditEmpPage --> EmpForm
    
    EmpForm --> EmpService["employeeService<br/>API calls"]
    EmpList --> EmpService
    
    style App fill:#e1f5ff
    style HomePage fill:#e1f5ff
    style EmpListPage fill:#e1f5ff
    style AddEmpPage fill:#e1f5ff
    style EditEmpPage fill:#e1f5ff
    style EmpList fill:#b3e5fc
    style EmpCard fill:#b3e5fc
    style EmpActions fill:#b3e5fc
    style EmpForm fill:#b3e5fc
    style EmpService fill:#fff3e0
```

### 3.3 State Management Strategy

**Local Component State:**
- Form input values
- Loading/error states for individual operations
- UI states (modal open/close, sorting, filtering)

**Custom Hooks (Recommended for simplicity):**
- `useEmployees()` - Fetch and manage employee list
- `useForm()` - Manage form state and validation

**Optional: Context API or Redux (for future scaling)**
- Global notification system
- User preferences
- Authentication state (future requirement)

### 3.4 API Client (employeeService.js)

```javascript
// Base configuration
const API_BASE = 'http://localhost:8080/api';

export const employeeService = {
  // Fetch all employees
  getAll: () => GET(`${API_BASE}/employees`),
  
  // Fetch single employee
  getById: (id) => GET(`${API_BASE}/employees/${id}`),
  
  // Create new employee
  create: (data) => POST(`${API_BASE}/employees`, data),
  
  // Update employee
  update: (id, data) => PUT(`${API_BASE}/employees/${id}`, data),
  
  // Delete employee
  delete: (id) => DELETE(`${API_BASE}/employees/${id}`)
};
```

---

## 4. Backend Architecture

### 4.1 Spring Boot Project Structure

```
src/
├── main/
│   ├── java/com/empman/
│   │   ├── EmpmanApplication.java      # Spring Boot entry point
│   │   ├── config/
│   │   │   ├── WebConfig.java          # CORS, web configuration
│   │   │   └── DatabaseConfig.java     # H2 database setup
│   │   ├── controller/
│   │   │   └── EmployeeController.java # REST endpoints
│   │   ├── service/
│   │   │   └── EmployeeService.java    # Business logic
│   │   ├── repository/
│   │   │   └── EmployeeRepository.java # JPA repository
│   │   ├── entity/
│   │   │   └── Employee.java           # JPA entity model
│   │   ├── dto/
│   │   │   ├── EmployeeDTO.java        # Request/Response DTO
│   │   │   └── ErrorResponse.java      # Error response format
│   │   ├── exception/
│   │   │   ├── ResourceNotFoundException.java
│   │   │   ├── ValidationException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   └── validator/
│   │       └── EmployeeValidator.java  # Business validation
│   └── resources/
│       ├── application.properties       # Configuration
│       ├── data.sql                     # Initial data (optional)
│       └── schema.sql                   # Database schema
└── test/
    └── java/com/empman/
        └── service/
            └── EmployeeServiceTest.java
```

### 4.2 Core Entities & DTOs

**Employee Entity (JPA Model):**
```
Employee
├── id (Long, PK, auto-generated)
├── name (String, NOT NULL, max 255)
├── email (String, NOT NULL, UNIQUE, max 255)
├── department (String, NOT NULL, max 100)
├── salary (BigDecimal, NOT NULL, >= 0)
├── createdAt (LocalDateTime, auto-set)
└── updatedAt (LocalDateTime, auto-update)
```

**EmployeeDTO (API Contract):**
```
EmployeeDTO
├── id (Long)
├── name (String)
├── email (String)
├── department (String)
└── salary (BigDecimal)
```

### 4.3 REST API Contract

#### Endpoint: POST /api/employees
**Create Employee**
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 80000
}

Response (201 Created):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 80000
}

Response (400 Bad Request):
{
  "error": "Email already exists",
  "timestamp": "2026-08-16T10:30:00Z"
}
```

#### Endpoint: GET /api/employees
**List All Employees**
```json
Response (200 OK):
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "salary": 80000
  }
]

Response (200 OK - Empty):
[]
```

#### Endpoint: GET /api/employees/{id}
**Get Employee by ID**
```json
Response (200 OK):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 80000
}

Response (404 Not Found):
{
  "error": "Employee not found",
  "timestamp": "2026-08-16T10:30:00Z"
}
```

#### Endpoint: PUT /api/employees/{id}
**Update Employee**
```json
Request:
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "department": "Sales",
  "salary": 90000
}

Response (200 OK):
{
  "id": 1,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "department": "Sales",
  "salary": 90000
}

Response (404 Not Found):
{
  "error": "Employee not found"
}
```

#### Endpoint: DELETE /api/employees/{id}
**Delete Employee**
```json
Response (204 No Content):
(empty body)

Response (404 Not Found):
{
  "error": "Employee not found"
}
```

### 4.4 Service Layer Logic

**EmployeeService Responsibilities:**
- `getAll()` - Retrieve all employees
- `getById(id)` - Retrieve single employee
- `create(dto)` - Create new employee with validation
- `update(id, dto)` - Update employee with validation
- `delete(id)` - Delete employee
- Email uniqueness validation
- Business rule enforcement

### 4.5 Error Handling Strategy

```mermaid
graph TD
    Request["HTTP Request"]
    Controller["EmployeeController"]
    Service["EmployeeService"]
    Exception{"Exception Thrown?"}
    Handler["GlobalExceptionHandler"]
    Response["HTTP Response<br/>with Error"]
    
    Request --> Controller
    Controller --> Service
    Service --> Exception
    Exception -->|Yes| Handler
    Handler --> Response
    Exception -->|No| Request
    
    style Request fill:#e1f5ff
    style Controller fill:#fff3e0
    style Service fill:#fff3e0
    style Exception fill:#ffebee
    style Handler fill:#ffebee
    style Response fill:#ffebee
```

**Handled Exceptions:**
- `ResourceNotFoundException` → 404 Not Found
- `ValidationException` → 400 Bad Request
- `DataIntegrityViolationException` → 409 Conflict (duplicate email)
- Generic Exception → 500 Internal Server Error

---

## 5. Database Architecture

### 5.1 H2 Database Schema

```sql
CREATE TABLE employee (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    salary DECIMAL(19,2) NOT NULL CHECK (salary >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email ON employee(email);
CREATE INDEX idx_department ON employee(department);
```

### 5.2 H2 Configuration Options

**Option 1: File-Based (Persistent)**
```properties
spring.datasource.url=jdbc:h2:file:./data/empman
spring.h2.console.enabled=true
```

**Option 2: In-Memory (Development)**
```properties
spring.datasource.url=jdbc:h2:mem:empmandb
spring.h2.console.enabled=true
```

**Recommended:** File-based for data persistence across restarts

### 5.3 Database Initialization

**Schema Creation:** Automatic via Spring Data JPA
- Hiberniate `ddl-auto` property set to `update` or `validate`

**Sample Data:** Optional data.sql file for initial test data

---

## 6. Deployment Architecture

### 6.1 Deployment Topology

```
┌─────────────────────────────────────────────┐
│         Production Environment              │
├─────────────────────────────────────────────┤
│  Nginx/Apache (Reverse Proxy, Optional)     │
│         │                                   │
│         ├─── Port 80 (HTTP) / 443 (HTTPS)  │
│         │                                   │
├─────────────────────────────────────────────┤
│  Single Server (or Container)               │
│  ├─────────────────────────────────────┐   │
│  │  Spring Boot Application            │   │
│  │  - Port 8080 (internal)            │   │
│  │  - Embedded Tomcat                 │   │
│  │  - H2 Database Driver              │   │
│  └─────────────────────────────────────┘   │
│  ├─────────────────────────────────────┐   │
│  │  React Static Files                 │   │
│  │  - index.html                       │   │
│  │  - JavaScript bundles               │   │
│  │  - CSS/Images                       │   │
│  └─────────────────────────────────────┘   │
├─────────────────────────────────────────────┤
│  File System                                 │
│  └── data/empman.h2.db (Database file)     │
└─────────────────────────────────────────────┘
```

### 6.2 Build & Deployment Process

1. **Frontend Build:** `npm run build` → generates `dist/` folder
2. **Backend Build:** `mvn clean package` → generates `.jar` file
3. **Artifact:** Spring Boot JAR with embedded server
4. **Deployment:** Copy JAR to server, run `java -jar empman.jar`
5. **React Files:** Served as static content from Spring Boot

---

## 7. Cross-Cutting Concerns

### 7.1 Logging

**Strategy:** SLF4J + Logback (Spring Boot default)

**Logging Points:**
- Controller method entry/exit
- Service business logic
- Database operations
- Exceptions and errors
- Request/Response payloads (for debugging)

### 7.2 Security Considerations

**Current Implementation (MVP):**
- No authentication/authorization
- Input validation (server-side, mandatory)
- SQL injection prevention via parameterized queries (JPA)
- CORS configured for frontend origin

**Future Enhancements:**
- JWT authentication
- Role-based access control
- HTTPS enforcement
- API rate limiting
- Request logging and audit trail

### 7.3 Validation Strategy

**Client-Side (React):**
- Real-time form validation
- User-friendly error messages
- Prevent submission of invalid data

**Server-Side (Spring Boot):**
- Mandatory validation for all inputs
- Email format and uniqueness checks
- Salary range validation
- Required field validation
- Custom validators via `@Validated` annotation

### 7.4 Error Handling & Recovery

**User-Facing Errors:**
- Meaningful error messages
- Specific error codes
- Suggestions for correction

**System Errors:**
- Logged for troubleshooting
- Generic message to user
- Automatic recovery where possible

---

## 8. Performance Considerations

### 8.1 Scalability

**Current Capacity:**
- Supports ~1000 employees (per requirements)
- Single server deployment
- File-based H2 database

**Optimization Opportunities:**
- Connection pooling (HikariCP - already in Spring Boot)
- Lazy loading for relationships
- Pagination for employee list (future)
- Caching strategies (Redis - future)
- Database indexing on email and department

### 8.2 Response Time Targets

- List employees: < 2 seconds
- Add/Edit/Delete: < 1 second
- Page load: < 3 seconds

**Monitoring:** Application monitoring via logs and metrics

---

## 9. Architectural Decisions

### Decision 1: Three-Tier Architecture
**Rationale:** Clear separation of concerns, easy to test, follows industry best practices

### Decision 2: Spring Boot for Backend
**Rationale:** Rapid development, extensive ecosystem, production-ready, easy deployment

### Decision 3: React for Frontend
**Rationale:** Modern, component-based, excellent tooling, matches requirements

### Decision 4: H2 Database
**Rationale:** Lightweight, embedded, no separate database server needed, perfect for MVP

### Decision 5: REST API
**Rationale:** Standard, stateless, easy to test, browser-compatible

### Decision 6: JPA/Hibernate ORM
**Rationale:** Reduces boilerplate, prevents SQL injection, database agnostic

### Decision 7: No Authentication in MVP
**Rationale:** Not in requirements, simplifies initial development, can be added later

### Decision 8: DTO Pattern
**Rationale:** Decouples API contract from internal entities, allows independent evolution

---

## 10. Known Limitations & Technical Debt

1. **No multi-user support** - Application assumes single user
2. **No authentication** - Anyone with access can modify data
3. **No audit trail** - Cannot track who modified what and when
4. **Limited scalability** - Single server, file-based DB
5. **No API documentation** - Should add Swagger/OpenAPI
6. **No input sanitization** - Trust server-side validation
7. **No caching** - All requests hit database
8. **No versioning** - API changes will break clients

---

## 11. Migration & Upgrade Path

**Phase 2 Potential Enhancements:**
1. Add authentication (JWT, OAuth2)
2. Implement soft deletes (archived employees)
3. Add audit logging
4. Pagination for employee list
5. Advanced search/filtering
6. Salary history tracking
7. Department management
8. Bulk import/export

**Database Migration:** Use Flyway or Liquibase for schema versioning

---

## 12. Architecture Review Checklist

- [x] Meets functional requirements
- [x] Meets non-functional requirements
- [x] Clear separation of concerns
- [x] Technology stack justified
- [x] Error handling defined
- [x] Security considerations addressed
- [x] Scalability path clear
- [x] Testability ensured
- [x] Deployment strategy defined
- [x] Known limitations documented

---

## 13. Appendix: Technology Versions

**Recommended Stack:**
- Java 11+ (LTS recommended: Java 17)
- Spring Boot 2.7.x or 3.x LTS
- React 17+ or 18+
- Node.js 18+ (for frontend build)
- Maven 3.8+ (or Gradle 7.x)
- H2 1.4.x

**Development Tools:**
- VS Code or IntelliJ IDEA
- Postman or Insomnia (API testing)
- Chrome DevTools (frontend debugging)
- Git for version control

---

## 14. Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-08-16 | AI Assistant | Initial architecture design based on approved requirements |

---

## 15. Sign-Off

**Architecture Status:** ✅ Ready for Implementation

**Next Phase:** Design Review → Implementation Planning → Development

**Review Gate:** Architecture review passed. Ready to proceed with:
1. Implementation planning
2. Development environment setup
3. Code scaffolding
4. Unit test framework setup
