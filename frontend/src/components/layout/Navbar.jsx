import { NavLink, useNavigate } from 'react-router-dom';
import { Apple, LayoutDashboard, LogOut, PlusCircle, Salad, User, Users } from 'lucide-react';
import { useAuth } from '../../context/useAuth';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/dashboard" className="brand">
          <span className="brand-icon">
            <Salad size={20} />
          </span>
          <span>Nutrify</span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={17} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/foods"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Apple size={17} />
            <span>Foods</span>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <User size={17} />
            <span>Profile</span>
          </NavLink>

          {isAdmin && (
            <>
              <NavLink
                to="/admin/add-food"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <PlusCircle size={17} />
                <span>Add Food</span>
              </NavLink>
              <NavLink
                to="/admin/users"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Users size={17} />
                <span>Users</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-user">
          <div className="user-pill">
            <span>{user?.email}</span>
            <span className={`role-badge ${user?.role === 'admin' ? 'admin' : 'user'}`}>
              {user?.role}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleLogout}
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
