# Employee Management Application - Frontend

React single-page application for Employee Management System. Provides user interface for CRUD operations with real-time validation and error handling.

## Technologies

- **Framework:** React 18.2.0
- **Routing:** React Router DOM 6.16.0
- **HTTP Client:** Fetch API (Browser native)
- **Build Tool:** Create React App / npm
- **Testing:** Jest, React Testing Library, Playwright

## Project Structure

```
frontend/
├── package.json
├── public/
│   ├── index.html
│   └── favicon.ico
├── README.md
├── src/
│   ├── App.jsx (Main app component with routing)
│   ├── index.js (Entry point)
│   ├── components/
│   │   ├── Employee/
│   │   │   ├── EmployeeForm.jsx (Add/Edit form)
│   │   │   ├── EmployeeList.jsx (Display employees)
│   │   │   ├── EmployeeActions.jsx (Edit/Delete buttons)
│   │   │   ├── EmployeeForm.test.jsx
│   │   │   └── EmployeeList.test.jsx
│   │   └── Layout/
│   │       └── Header.jsx (Header, Alert, Modal components)
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── EmployeeListPage.jsx
│   │   ├── AddEmployeePage.jsx
│   │   └── EditEmployeePage.jsx
│   ├── services/
│   │   ├── employeeService.js (API client)
│   │   └── employeeService.test.js
│   ├── hooks/
│   │   ├── useEmployees.js (Custom hook for employee data)
│   │   └── useForm.js (Custom hook for form state)
│   ├── utils/
│   │   ├── validation.js (Client-side validation)
│   │   ├── validation.test.js
│   │   └── constants.js
│   └── styles/
│       ├── index.css (Main styles)
│       ├── components.css (Component styles)
│       └── pages.css (Page styles)
├── e2e/
│   └── employee-workflow.spec.js (Playwright E2E tests)
└── playwright.config.js
```

## Prerequisites

- Node.js 16.x or higher
- npm 8.x or higher
- Backend API running on `http://localhost:8080`

## Installation & Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

### Development Server

```bash
npm start
```

The application will start on `http://localhost:3000` and automatically open in your browser.

### Build for Production

```bash
npm run build
```

The optimized production build will be created in the `build/` directory.

## Component Architecture

### Pages
- **HomePage** - Welcome page with navigation
- **EmployeeListPage** - Display all employees with search/filter
- **AddEmployeePage** - Form for creating new employee
- **EditEmployeePage** - Form for updating existing employee

### Components
- **EmployeeForm** - Reusable form for add/edit operations
- **EmployeeList** - Table displaying employees
- **EmployeeActions** - Edit/Delete buttons for each employee
- **Header** - Application header and navigation
- **Alert** - Success/Error messages
- **Modal** - Confirmation dialogs
- **LoadingSpinner** - Loading indicator

### Custom Hooks
- **useEmployees** - Manage employee data (fetch, create, update, delete)
- **useForm** - Manage form state and validation

## API Integration

The frontend communicates with the backend API at `http://localhost:8080/api/employees`.

### Endpoints Used

```javascript
// Get all employees
GET /api/employees

// Get single employee
GET /api/employees/{id}

// Create employee
POST /api/employees
Body: { name, email, department, salary }

// Update employee
PUT /api/employees/{id}
Body: { name, email, department, salary }

// Delete employee
DELETE /api/employees/{id}
```

## Validation

### Client-Side Validation
- Name: Required, non-empty string
- Email: Required, valid email format
- Department: Required, non-empty string
- Salary: Required, positive number

### Real-Time Validation
- Validation errors displayed on blur
- Form submission prevented if validation fails
- Error messages shown for each field

## Running Tests

### Component & Unit Tests

```bash
npm test
```

Tests will run in watch mode. Press `q` to quit.

### Test Coverage Report

```bash
npm test -- --coverage
```

Coverage report will be displayed in terminal.

### Unit Test Files
- **EmployeeForm.test.jsx** - Form validation and submission
- **EmployeeList.test.jsx** - List rendering and empty states
- **employeeService.test.js** - API client functions
- **validation.test.js** - Validation utility functions

### E2E Tests (Playwright)

**Note:** Requires backend running on port 8080 and frontend on port 3000.

```bash
npx playwright test
```

### E2E Test Scenarios
- Load home page
- Navigate to employees list
- Add new employee
- Edit employee details
- Delete employee
- Form validation errors
- API error handling

## Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_BASE_URL=http://localhost:8080/api/employees
```

Default: `http://localhost:8080/api/employees`

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features

✓ View all employees  
✓ Add new employee  
✓ Edit employee details  
✓ Delete employee with confirmation  
✓ Real-time form validation  
✓ Email uniqueness validation (server-side)  
✓ Error handling and user feedback  
✓ Responsive design (mobile-friendly)  
✓ Loading states  
✓ Empty state messages  

## Performance Optimization

- Code splitting with React Router
- Lazy loading of components
- Memoization of callbacks with useCallback
- Optimized re-renders

## Styling

CSS is organized into:
- **index.css** - Global styles, layout, utilities
- **components.css** - Component-specific styles
- **pages.css** - Page-specific styles

Color scheme:
- Primary: #667eea (Purple)
- Success: #28a745 (Green)
- Danger: #dc3545 (Red)
- Background: #f5f5f5 (Light gray)

## Troubleshooting

**Backend connection refused:**
- Ensure backend is running on port 8080
- Check CORS configuration in backend

**Port 3000 already in use:**
```bash
PORT=3001 npm start
```

**Module not found errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Clear cache:**
```bash
npm start -- --reset-cache
```

## Building & Deployment

### Local Build

```bash
npm run build
```

### Serve Production Build Locally

```bash
npm install -g serve
serve -s build
```

### Deploy to Production

The `build/` directory contains static files ready to deploy to any web server:
- Apache
- Nginx
- AWS S3
- GitHub Pages
- Netlify
- Vercel

## Additional Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Jest Testing Documentation](https://jestjs.io/)
- [React Testing Library Documentation](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)

## License

This project is part of the Employee Management Application GHC initiative.
