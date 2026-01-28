import React from 'react';
import { Users, Package, DollarSign, LifeBuoy, Tag, ChevronRight } from 'lucide-react';
import evano from "../avatars/evano.png";

function Sidebar() {
  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="logo-section">
        <div className="logo-icon">
          <div className="logo-shape"></div>
        </div>
        <div>
          <span className="logo-text">Dashboard</span>
          <span className="logo-version">v.01</span>
        </div>
      </div>

      {/* Menu de navigation */}
      <nav className="navigation">
        <a href="#" className="nav-item">
          <div className="nav-content">
            <div className="dashboard-icon"></div>
            <span>Dashboard</span>
          </div>
        </a>

        <a href="#" className="nav-item">
          <div className="nav-content">
            <Package className="nav-icon" />
            <span>Product</span>
          </div>
          <ChevronRight className="chevron-icon" />
        </a>

        <a href="#" className="nav-item active">
          <div className="nav-content">
            <Users className="nav-icon" />
            <span>Customers</span>
          </div>
          <ChevronRight className="chevron-icon" />
        </a>

        <a href="#" className="nav-item">
          <div className="nav-content">
            <DollarSign className="nav-icon" />
            <span>Income</span>
          </div>
          <ChevronRight className="chevron-icon" />
        </a>

        <a href="#" className="nav-item">
          <div className="nav-content">
            <Tag className="nav-icon" />
            <span>Promote</span>
          </div>
          <ChevronRight className="chevron-icon" />
        </a>

        <a href="#" className="nav-item">
          <div className="nav-content">
            <LifeBuoy className="nav-icon" />
            <span>Help</span>
          </div>
          <ChevronRight className="chevron-icon" />
        </a>
      </nav>

      {/* Carte d'upgrade */}
      <div className="upgrade-card">
        <p className="upgrade-text">
          Upgrade to <strong>PRO</strong> to get access all Features!
        </p>
        <button className="upgrade-button">Get Pro Now!</button>
      </div>

      {/* Profil utilisateur */}
      <div className="user-profile">
        <div className="user-info">
          <div className="user-avatar">
          <img
            src={evano}
            alt="Evano profile"
            className="profile-avatar"
          />
          </div>
          <div>
            <p className="user-name">Evano</p>
            <p className="user-role">Project Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;