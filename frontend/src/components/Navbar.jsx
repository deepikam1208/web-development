import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        🗺️ TravelPlanner
      </Link>
      <div className="nav-right">
        <span className="nav-user">Welcome, <span>{user.name}</span></span>
        <button className="btn-logout" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}