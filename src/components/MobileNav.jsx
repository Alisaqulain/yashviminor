import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MobileNav = () => {
  const { isAdmin } = useAuth();
  const location = useLocation();

  const userLinks = [
    { path: '/dashboard', icon: '📊', label: 'Home' },
    { path: '/plans', icon: '📦', label: 'Plans' },
    { path: '/billing', icon: '💳', label: 'Bills' },
    { path: '/support', icon: '🎧', label: 'Support' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ];

  const links = isAdmin ? [] : userLinks;

  if (isAdmin) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 lg:hidden">
      <div className="flex justify-around items-center h-16">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex flex-col items-center justify-center flex-1 h-full ${
                isActive ? 'text-primary-600' : 'text-gray-500'
              }`}
            >
              <span className="text-2xl mb-1">{link.icon}</span>
              <span className="text-xs font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;

