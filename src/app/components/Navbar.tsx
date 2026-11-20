import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Star } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'My Portfolio', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Education', path: '/education' },
    { label: 'Experience', path: '/experience' },
    { label: 'Projects', path: '/projects' },
    { label: 'Other', path: '/other' },
    { label: 'Connect Me', path: '/connect' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="font-bold text-xl text-gray-900 hover:text-gray-700 transition-colors">
            My Portfolio
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(1).map((item) => {
              const isOther = item.path === '/other';
              const current = isActive(item.path);

              if (isOther) {
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.03] active:scale-95 ${
                      current
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-xs ring-2 ring-amber-400/50 ring-offset-1'
                        : 'bg-amber-50/90 hover:bg-amber-100 text-amber-900 border border-amber-200/90 hover:border-amber-300'
                    }`}
                  >
                    <Star
                      className={`w-3.5 h-3.5 transition-colors ${
                        current
                          ? 'text-white fill-white'
                          : 'text-amber-500 fill-amber-400'
                      }`}
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative transition-all duration-300 ${
                    current
                      ? 'text-gray-900 font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                  {current && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gray-900 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-100">
            {navItems.slice(1).map((item) => {
              const isOther = item.path === '/other';
              const current = isActive(item.path);

              if (isOther) {
                return (
                  <div key={item.path} className="py-0.5">
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                        current
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold shadow-xs'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 font-medium'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          current
                            ? 'text-white fill-white'
                            : 'text-amber-500 fill-amber-400'
                        }`}
                      />
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    current
                      ? 'bg-gray-100 text-gray-900 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
