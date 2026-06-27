import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Frontend validation
      if (!formData.email || !formData.password) {
        setError('All fields are required');
        setIsLoading(false);
        return;
      }

      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        setError('Invalid email format');
        setIsLoading(false);
        return;
      }

      const res = await axios.post(
        'http://localhost:3000/api/login',
        formData
      );

      const { token, user } = res.data;

      // token save
      localStorage.setItem('token', token);

      // auth context login
      login(user);

      // redirect
      navigate('/dashboard');

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Invalid credentials or connection error.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p className="text-muted">
            Sign in to access your Aura Jewels account.
          </p>
        </div>

        {error && (
          <div className="form-error mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>

            <input
              type="email"
              id="email"
              className="form-input"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>

            <input
              type="password"
              id="password"
              className="form-input"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value
                })
              }
              required
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full mt-4"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>

        </form>

        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/signup">
            Create one
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;