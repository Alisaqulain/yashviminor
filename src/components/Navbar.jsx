import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              📱 TelecomBilling
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/plans"
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Plans
                </Link>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {isAdmin ? (
                  <>
                    <Link
                      to="/admin/dashboard"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/admin/users"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Users
                    </Link>
                    <Link
                      to="/admin/plans"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Plans
                    </Link>
                    <Link
                      to="/admin/reports"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Reports
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/dashboard"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/plans"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Plans
                    </Link>
                    <Link
                      to="/billing"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Billing
                    </Link>
                    <Link
                      to="/support"
                      className="text-gray-700 hover:text-primary-600 transition-colors"
                    >
                      Support
                    </Link>
                  </>
                )}
                <div className="flex items-center space-x-4">
                  <Link
                    to={isAdmin ? "/admin/dashboard" : "/profile"}
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    {user?.name}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="btn-secondary"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

