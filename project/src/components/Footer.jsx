import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-orange-400 mb-4">ATHARVA</h3>
            <p className="text-xs leading-relaxed mb-4">
              Home Nursing Services & Rehabilitation Center providing compassionate care with commitment.
              We are dedicated to delivering quality healthcare services at home.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="hover:text-orange-400 transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Twitter size={18} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Instagram size={18} />
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-orange-400 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-orange-400 transition">Home</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-orange-400 transition">Our Services</Link>
              </li>
              <li>
                <Link to="/clients" className="hover:text-orange-400 transition">Clients</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-orange-400 transition">Careers</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange-400 transition">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-orange-400 mb-4">Services</h3>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-orange-400 transition cursor-pointer">Home Nursing Care</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Elderly Care</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Post-Operative Care</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Physiotherapy</li>
              <li className="hover:text-orange-400 transition cursor-pointer">Mother & Baby Care</li>
              <li className="hover:text-orange-400 transition cursor-pointer">ICU Care at Home</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-orange-400 mb-4">Contact Info</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>Area as per assignment<br />Home Care Services & Rehabilitation Centers</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-orange-400 transition">+123 456 7890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0" />
                <a href="mailto:[email protected]" className="hover:text-orange-400 transition">[email protected]</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-8 pt-6 text-center">
          <p className="text-xs text-gray-300">
            &copy; {new Date().getFullYear()} Atharva Home Nursing Services & Rehabilitation Center. All rights reserved.
          </p>
          <p className="text-xs text-orange-400 mt-2 italic">
            Join Us & Make a Difference in People's Lives
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
