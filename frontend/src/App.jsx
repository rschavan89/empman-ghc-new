import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Layout/Header';
import { HomePage } from './pages/HomePage';
import { EmployeeListPage } from './pages/EmployeeListPage';
import { AddEmployeePage } from './pages/AddEmployeePage';
import { EditEmployeePage } from './pages/EditEmployeePage';
import './styles/index.css';

/**
 * App Component - Main application component with routing.
 */
function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/add" element={<AddEmployeePage />} />
            <Route path="/edit/:id" element={<EditEmployeePage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; 2026 Employee Management System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
