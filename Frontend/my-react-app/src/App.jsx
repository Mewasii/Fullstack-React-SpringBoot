import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/LoginForm/LoginForm';
import Header from "./components/Header/Header";
import HomePage from './pages/HomePage/HomePage';
import { authService } from './services/authService';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = React.useState(null);

  const handleLoginSuccess = (response) => {
    console.log('Login successful:', response);
    const user = authService.getCurrentUser();
    
    setCurrentUser(user);
  };

  const handleLoginError = (error) => {
    console.error('Login failed:', error);
    alert(`Login failed: ${error.message}`);
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  React.useEffect(() => {
    if (authService.isAuthenticated()) {
      const user = authService.getCurrentUser();
      setCurrentUser(user);
    }
  }, []);

  return (
    <Router>
      <div className="app">
        <Header currentUser={currentUser} onLogout={handleLogout} />
        
        <div className="main-content">
          <Routes>
            <Route 
              path="/login" 
              element={
                currentUser ? (
                  <Navigate to="/" replace />
                ) : (
                  <div className="login-container">
                    <div className="app-container">
                      <LoginForm 
                        onLoginSuccess={handleLoginSuccess}
                        onLoginError={handleLoginError}
                      />
                    </div>
                  </div>
                )
              } 
            />
            
            <Route 
              path="/" 
              element={
                currentUser ? (
                  <HomePage currentUser={currentUser} />
                ) : (
                  <Navigate to="/login" replace />
                )
              } 
            />
            
            {/* Thêm các route khác */}
            <Route path="/about" element={<div>About Us Page</div>} />
            <Route path="/profile" element={<div>Profile Page</div>} />
            <Route path="/orders" element={<div>Orders Page</div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;