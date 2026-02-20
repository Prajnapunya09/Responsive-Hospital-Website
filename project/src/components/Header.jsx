import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { useState } from 'react';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-2">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+1234567890" className="flex items-center gap-1 hover:text-orange-300 transition">
              <Phone size={14} />
              <span>+123 456 7890</span>
            </a>
            <a href="mailto:[email protected]" className="flex items-center gap-1 hover:text-orange-300 transition">
              <Mail size={14} />
              <span>[email protected]</span>
            </a>
          </div>
          <div className="text-xs">24/7 Emergency Services Available</div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-orange-600">ATHARVA</h1>
              <p className="text-xs md:text-sm text-blue-800 font-semibold">HOME NURSING SERVICES</p>
              <p className="text-xs text-blue-700">& REHABILITATION CENTER</p>
              <p className="text-xs italic text-gray-600 mt-1">We Care with Compassion & Commitment</p>
            </div>
          </Link>

          <button
            className="md:hidden text-blue-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <nav className="hidden md:flex gap-6">
            <Link
              to="/"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/') ? 'text-orange-600' : 'text-gray-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/services') ? 'text-orange-600' : 'text-gray-700'
              }`}
            >
              Services
            </Link>
            <Link
              to="/clients"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/clients') ? 'text-orange-600' : 'text-gray-700'
              }`}
            >
              Clients
            </Link>
            <Link
              to="/careers"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/careers') ? 'text-orange-600' : 'text-gray-700'
              }`}
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/contact') ? 'text-orange-600' : 'text-gray-700'
              }`}
            >
              Contact
            </Link>
          </nav>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link
              to="/"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/') ? 'text-orange-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/services') ? 'text-orange-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/clients"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/clients') ? 'text-orange-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Clients
            </Link>
            <Link
              to="/careers"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/careers') ? 'text-orange-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium hover:text-orange-600 transition ${
                isActive('/contact') ? 'text-orange-600' : 'text-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
