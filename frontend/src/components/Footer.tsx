import { Phone, MapPin, Clock, Heart } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'maa-durga-clinic');

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-teal-900 text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-teal-600 shrink-0">
                <img
                  src="/assets/generated/clinic-logo.dim_256x256.png"
                  alt="Maa Durga Clinic"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-lg leading-tight">
                  Maa Durga Clinic
                </h3>
                <p className="text-teal-300 text-xs">Ranchi, Jharkhand</p>
              </div>
            </div>
            <p className="text-teal-200 text-sm leading-relaxed mb-5">
              Best medical treatment & medicine at minimum cost. Serving the Konge community with
              compassion and care, 24 hours a day.
            </p>
            <div className="flex items-center gap-1.5 text-gold-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-gold-400 text-base">★</span>
              ))}
              <span className="text-white font-bold ml-1">5.0</span>
              <span className="text-teal-300 text-sm ml-1">(27 reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-base">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-teal-200 hover:text-gold-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 group-hover:bg-gold-400 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-base">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-400 mt-0.5 shrink-0" />
                <p className="text-teal-200 text-sm leading-relaxed">
                  Montfort school, Konge Jaypur Road,<br />
                  Near Government School,<br />
                  Ranchi, Jharkhand 834008
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold-400 shrink-0" />
                <a
                  href="tel:07633021168"
                  className="text-teal-200 hover:text-gold-400 text-sm transition-colors font-medium"
                >
                  076330 21168
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-gold-400 shrink-0" />
                <span className="text-teal-200 text-sm">Open 24 Hours, 7 Days a Week</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-teal-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-teal-400 text-sm text-center sm:text-left">
            © {year} Maa Durga Clinic. All rights reserved.
          </p>
          <p className="text-teal-400 text-sm flex items-center gap-1.5">
            Built with{' '}
            <Heart size={13} className="fill-gold-400 text-gold-400" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-300 font-medium transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
