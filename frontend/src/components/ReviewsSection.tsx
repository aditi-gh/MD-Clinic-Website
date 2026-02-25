import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Aayu',
    initials: 'A',
    review: 'Friendly staff, top-notch treatment, and a clean facility.',
    rating: 5,
    color: 'bg-teal-600',
  },
  {
    name: 'Vikram Kumar Pathak',
    initials: 'VK',
    review: 'Very good clinic & Doctors and staffs behaviour excellent 👍',
    rating: 5,
    color: 'bg-gold-500',
  },
  {
    name: 'Rijwan King',
    initials: 'RK',
    review: 'Best medical services.',
    rating: 5,
    color: 'bg-teal-700',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < count ? 'fill-gold-400 text-gold-400' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-warm-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            Patient Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-teal-900 mb-5">
            What Our Patients Say
          </h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full mb-6" />
        </div>

        {/* Overall Rating Card */}
        <div className="bg-white rounded-2xl shadow-clinic border border-teal-50 p-8 mb-12 max-w-sm mx-auto text-center">
          <div className="text-6xl font-heading font-bold text-teal-800 mb-2">5.0</div>
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="fill-gold-400 text-gold-400" />
            ))}
          </div>
          <p className="text-gray-500 font-medium">Based on 27 Google Reviews</p>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              <span className="text-gray-500 text-sm">Google Reviews</span>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-6 shadow-clinic border border-teal-50 hover:shadow-md hover:border-teal-100 transition-all duration-200 flex flex-col"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote size={28} className="text-teal-100 fill-teal-100" />
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-base leading-relaxed flex-1 mb-6 italic">
                "{review.review}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div
                  className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="font-semibold text-teal-800 text-sm">{review.name}</p>
                  <StarRating count={review.rating} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Write a Review CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">Had a great experience? Share it with others!</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-200"
          >
            <Star size={16} />
            Write a Review
          </a>
        </div>
      </div>
    </section>
  );
}
