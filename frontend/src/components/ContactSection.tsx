import { MapPin, Phone, Clock, Navigation, CheckCircle } from 'lucide-react';

const hours = [
  { day: 'Monday', time: 'Open 24 Hours' },
  { day: 'Tuesday', time: 'Open 24 Hours' },
  { day: 'Wednesday', time: 'Open 24 Hours' },
  { day: 'Thursday', time: 'Open 24 Hours' },
  { day: 'Friday', time: 'Open 24 Hours' },
  { day: 'Saturday', time: 'Open 24 Hours' },
  { day: 'Sunday', time: 'Open 24 Hours' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Contact & Location
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-teal-900 mb-5">
            Find Us & Get in Touch
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're conveniently located in Konge, Ranchi. Visit us anytime — we're open 24 hours a day.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-6 shadow-clinic border border-teal-50">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={22} className="text-teal-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-teal-800 mb-2">Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Montfort school, Konge Jaypur Road,<br />
                    Near Government School,<br />
                    Ranchi, Konge,<br />
                    Jharkhand 834008
                  </p>
                  <a
                    href="https://maps.google.com/?q=Maa+Durga+Clinic+Ranchi+Jharkhand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-teal-600 hover:text-teal-700 text-sm font-medium mt-3 transition-colors"
                  >
                    <Navigation size={14} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 shadow-clinic border border-teal-50">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-gold-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-gold-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-teal-800 mb-2">Phone</h3>
                  <a
                    href="tel:07633021168"
                    className="text-2xl font-bold text-teal-700 hover:text-teal-800 transition-colors"
                  >
                    076330 21168
                  </a>
                  <p className="text-gray-500 text-sm mt-1">Available 24 hours a day</p>
                  <a
                    href="tel:07633021168"
                    className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold mt-4 transition-colors shadow-sm"
                  >
                    <Phone size={14} />
                    Call Us Now
                  </a>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl p-6 shadow-clinic border border-teal-50">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-teal-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-heading font-semibold text-teal-800">Operating Hours</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                      Open Now
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 w-28">{h.day}</span>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle size={12} className="text-green-500" />
                          <span className="text-teal-700 font-medium">{h.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Areas Served */}
            <div className="bg-teal-700 rounded-2xl p-6 text-white">
              <h3 className="font-heading font-semibold mb-3 flex items-center gap-2">
                <Navigation size={18} className="text-gold-400" />
                Areas Served
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Konge', 'Ranchi', 'Jharkhand'].map((area) => (
                  <span
                    key={area}
                    className="bg-white/15 border border-white/20 text-white px-3 py-1.5 rounded-full text-sm font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="rounded-2xl overflow-hidden shadow-clinic border border-teal-100 min-h-[400px] lg:min-h-0">
            <iframe
              title="Maa Durga Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.5!2d85.3096!3d23.3441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7f7%3A0x5f7b8b8b8b8b8b8b!2sRanchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
