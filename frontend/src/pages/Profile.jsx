import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, User as UserIcon } from 'lucide-react';
import axios from 'axios';

const Profile = () => {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phonenumber: user?.phonenumber || '',
    currentPassword: '',
    newPassword: ''
  });

  const [status, setStatus] = useState({
    type: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const token = localStorage.getItem('token');

      const res = await axios.put(
        'http://localhost:3000/api/profile',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      updateUser(res.data.user);

      setFormData((prev) => ({
        ...prev,
        currentPassword: '',
        newPassword: ''
      }));

      setStatus({
        type: 'success',
        message: 'Profile updated successfully.'
      });

    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Failed to update profile.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">

      <aside className="dashboard-sidebar">
        <nav className="sidebar-nav">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive
                ? 'sidebar-link active'
                : 'sidebar-link'
            }
            end
          >
            <LayoutDashboard size={18} />
            Overview
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive
                ? 'sidebar-link active'
                : 'sidebar-link'
            }
          >
            <UserIcon size={18} />
            Profile
          </NavLink>

        </nav>
      </aside>

      <main className="dashboard-content">

        <div className="page-header">
          <h2>Profile Settings</h2>
          <p className="text-muted">
            Manage your personal information
            and security details.
          </p>
        </div>

        {status.message && (
          <div
            className={
              status.type === 'error'
                ? 'form-error mb-4'
                : 'form-success mb-4'
            }
          >
            {status.message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ maxWidth: '600px' }}
        >

          <div className="form-group">
            <label
              className="form-label"
              htmlFor="username"
            >
              Full Name
            </label>

            <input
              type="text"
              id="username"
              className="form-input"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value
                })
              }
              required
            />
          </div>

          <div className="form-group">
            <label
              className="form-label"
              htmlFor="email"
            >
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
            />
          </div>

          <div className="form-group">
            <label
              className="form-label"
              htmlFor="phonenumber"
            >
              Phone Number
            </label>

            <input
              type="tel"
              id="phonenumber"
              className="form-input"
              value={formData.phonenumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phonenumber: e.target.value
                })
              }
            />
          </div>

          <h3
            className="mt-4 mb-4"
            style={{
              paddingTop: '1rem',
              borderTop:
                '1px solid var(--color-border)'
            }}
          >
            Security
          </h3>

          <p
            className="text-muted mb-4"
            style={{ fontSize: '0.875rem' }}
          >
            Leave blank if you don't want to
            change password.
          </p>

          <div className="form-group">
            <label
              className="form-label"
              htmlFor="currentPassword"
            >
              Current Password
            </label>

            <input
              type="password"
              id="currentPassword"
              className="form-input"
              value={formData.currentPassword}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  currentPassword: e.target.value
                })
              }
            />
          </div>

          <div className="form-group">
            <label
              className="form-label"
              htmlFor="newPassword"
            >
              New Password
            </label>

            <input
              type="password"
              id="newPassword"
              className="form-input"
              value={formData.newPassword}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  newPassword: e.target.value
                })
              }
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary mt-4"
            disabled={isLoading}
          >
            {isLoading
              ? 'Saving...'
              : 'Save Changes'}
          </button>

        </form>

      </main>
    </div>
  );
};

export default Profile;