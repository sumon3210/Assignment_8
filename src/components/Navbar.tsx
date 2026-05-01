import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { LogOut, User as UserIcon, BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    ...(user ? [{ name: 'My Profile', path: '/my-profile' }] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-base-content/5 bg-base-100/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-content shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
              <BookOpen size={24} />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              SkillSphere
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === item.path ? 'text-primary' : 'text-base-content/70'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar border border-base-content/10">
                  <div className="w-10 rounded-full">
                    <img src={user.photoURL} alt={user.name} />
                  </div>
                </label>
                <ul tabIndex={0} className="menu dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100 rounded-box w-52 border border-base-content/5">
                  <li className="px-4 py-2 border-b border-base-content/5 mb-1">
                    <span className="font-bold block truncate">{user.name}</span>
                    <span className="text-xs text-base-content/60 truncate">{user.email}</span>
                  </li>
                  <li><Link to="/my-profile" className="gap-3"><UserIcon size={18} /> Profile</Link></li>
                  <li><button onClick={handleLogout} className="text-error gap-3"><LogOut size={18} /> Logout</button></li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn btn-ghost btn-sm px-6">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm px-6">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden btn btn-ghost btn-circle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 inset-x-0 bg-base-100 border-b border-base-content/5 p-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-medium p-2 rounded-lg ${
                location.pathname === item.path ? 'bg-primary/10 text-primary' : 'hover:bg-base-200'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-base-content/5 flex flex-col gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-3 p-2">
                  <img src={user.photoURL} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-bold leading-tight">{user.name}</p>
                    <p className="text-xs text-base-content/60">{user.email}</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="btn btn-error btn-outline w-full">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-ghost w-full">Login</Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-primary w-full">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
