const galleryImages = [
  {
    src: '/assets/generated/gallery-ward-overhead.dim_800x600.jpg',
    alt: 'Ward Overview – Maa Durga Clinic',
    caption: 'Patient Ward',
  },
  {
    src: '/assets/generated/gallery-patient-ward.dim_800x1000.jpg',
    alt: 'Patient Ward – Maa Durga Clinic',
    caption: 'Inpatient Care',
  },
  {
    src: '/assets/generated/gallery-reception.dim_800x1000.jpg',
    alt: 'Reception – Maa Durga Clinic',
    caption: 'Reception Desk',
  },
  {
    src: '/assets/generated/gallery-consultation-room.dim_1200x675.jpg',
    alt: 'Consultation Room – Maa Durga Clinic',
    caption: 'Consultation Room',
  },
  {
    src: '/assets/generated/gallery-signboard.dim_1200x900.jpg',
    alt: 'Clinic Signboard – Maa Durga Clinic',
    caption: 'Our Clinic',
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 md:py-24 bg-warm-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
            Inside Our Clinic
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-teal-900 mb-4">
            Photo Gallery
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 max-w-xl mx-auto text-sm md:text-base">
            Take a look inside Maa Durga Clinic — our clean, well-equipped
            facilities designed for your comfort and care.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-clinic bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-teal-900/0 group-hover:bg-teal-900/40 transition-all duration-400 rounded-2xl flex items-end">
                <div className="w-full px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block bg-white/90 text-teal-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                    {image.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
