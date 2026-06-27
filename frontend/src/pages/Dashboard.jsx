import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Heart, Clock, CreditCard, LayoutDashboard, User as UserIcon } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"} end>
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? "sidebar-link active" : "sidebar-link"}>
            <UserIcon size={18} /> Profile
          </NavLink>
          <div className="sidebar-link">
            <ShoppingBag size={18} /> Orders
          </div>
          <div className="sidebar-link">
            <Heart size={18} /> Wishlist
          </div>
          <div className="sidebar-link">
            <CreditCard size={18} /> Payment Methods
          </div>
        </nav>
      </aside>

      <main className="dashboard-content">
        <div className="page-header">
          <h2>Welcome back, {user?.name || 'Guest'}</h2>
          <p className="text-muted">Here's an overview of your Aura Jewels account.</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <ShoppingBag size={24} />
            </div>
            <div className="stat-info">
              <h4>Total Orders</h4>
              <p>3</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Heart size={24} />
            </div>
            <div className="stat-info">
              <h4>Wishlist Items</h4>
              <p>12</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Clock size={24} />
            </div>
            <div className="stat-info">
              <h4>Pending Shipments</h4>
              <p>1</p>
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <h3>Recent Orders</h3>
          <p className="text-muted mt-4">You have a shipment arriving on Oct 24th.</p>
          <button className="btn btn-outline mt-4">View Order Details</button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
