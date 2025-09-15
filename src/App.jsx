import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SIPCalculator from './components/SIPCalculator';
import AdviceForm from './components/AdviceForm';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoutes';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Protected routes */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sip" element={<SIPCalculator />} />
          <Route path="/ai-finance" element={<AdviceForm />} />
        </Route>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
