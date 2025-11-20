import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import InputField from '../InputField/InputField';
import Button from '../Button/Button';
import { authService } from '../../services/authService';
import './LoginForm.css';

const LoginForm = ({ onLoginSuccess, onLoginError }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation cơ bản
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const credentials = {
        username: formData.username.trim(),
        password: formData.password
      };

      const response = await authService.login(credentials);
      if (response.success && response.result.authenticated) {
        // Gọi callback thành công
        if (onLoginSuccess) {
          onLoginSuccess(response);
        }
        
        console.log('Login successful:', response);
      } else {
        throw new Error(response.message || 'Authentication failed');
      }
      
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please check your credentials.';
      setError(errorMessage);
      
      // Gọi callback lỗi
      if (onLoginError) {
        onLoginError(err);
      }
      
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const PasswordInput = (
    <div className="password-input-wrapper">
      <Lock size={20} className="input-field__icon" />
      <input
        type={showPassword ? "text" : "password"}
        value={formData.password}
        onChange={(e) => handleChange('password', e.target.value)}
        placeholder="Enter your password"
        required
        className="input-field__input"
        disabled={loading}
      />
      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword(!showPassword)}
        disabled={loading}
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );

  return (
    <div className="login-form">
      <div className="login-form__header">
        <h1>Welcome Back</h1>
        <p>Please sign in to your account</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="login-form__content">
        <InputField
          label="Username"
          type="text"
          value={formData.username}
          onChange={(e) => handleChange('username', e.target.value)}
          placeholder="Enter your username"
          required
          icon={Mail}
          disabled={loading}
        />

        <div className="input-field">
          <label className="input-field__label">Password</label>
          {PasswordInput}
        </div>

        <div className="login-form__options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
            />
            <span>Remember me</span>
          </label>
          <a href="#forgot" className="forgot-link">Forgot password?</a>
        </div>

        <Button 
          type="submit" 
          variant="primary" 
          disabled={loading}
          className="login-button"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="button-loader" />
              Signing In...
            </>
          ) : (
            'Sign In'
          )}
        </Button>
      </form>

      <div className="login-form__footer">
        <p>Don't have an account? <a href="#signup">Sign up</a></p>
      </div>
    </div>
  );
};

export default LoginForm;