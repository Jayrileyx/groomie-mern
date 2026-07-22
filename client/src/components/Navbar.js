import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { token, username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-wide">Groomie</Link>
      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:underline">Home</Link>
        {token ? (
          <>
            <Link to="/my-appointments" className="hover:underline">My Appointments</Link>
            <span className="text-indigo-200 text-sm">Hi, {username}</span>
            <button onClick={handleLogout} className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-indigo-50 text-sm font-medium">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-indigo-50 text-sm font-medium">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
