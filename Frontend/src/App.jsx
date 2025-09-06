import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import InboxPage from './pages/InboxPage'; // <-- 1. IMPORT THIS
import YourPostsPage from './pages/YourPostsPage';

// This will be the placeholder for your main Hub UI
const HubPlaceholder = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
        <h1 className="text-4xl font-bold text-indigo-600">Welcome to the Hub!</h1>
        <p className="mt-2 text-gray-600">This page is protected. The main dashboard UI will be built here.</p>
    </div>
);


function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected Routes */}
      <Route
        path="/hub"
        element={
          <ProtectedRoute>
            <DashboardPage /> 
          </ProtectedRoute>
        }
      />
      <Route
        path="/inbox" // <-- 2. ADD THIS NEW ROUTE
        element={ <ProtectedRoute> <InboxPage /> </ProtectedRoute> }
      />
      <Route path="/my-posts" element={ <ProtectedRoute> <YourPostsPage /> </ProtectedRoute> } />
    </Routes>
  );
}

export default App;