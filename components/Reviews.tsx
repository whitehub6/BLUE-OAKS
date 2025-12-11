import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    quote: "Blueoaks transformed our digital presence. The AI integration was seamless and the design is simply stunning.",
    author: "Sarah Jenkins",
    role: "CEO, TechFlow",
    stars: 5
  },
  {
    id: 2,
    quote: "Minimalist perfection. They understood our brand voice immediately and delivered a platform that truly speaks to our audience.",
    author: "David Kim",
    role: "Creative Director, Aura",
    stars: 5
  },
  {
    id: 3,
    quote: "The coding standards are world-class. From the React architecture to the backend scalability, everything is built to last.",
    author: "Elena Rodriguez",
    role: "CTO, FutureScale",
    stars: 5
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900">Client Stories.</h2>
          <p className="mt-4 text-xl text-neutral-500">Trust earned through excellence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="relative p-8 rounded-[2rem] bg-neutral-50 hover:bg-white border border-transparent hover:border-neutral-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="mb-6 text-blue-600 opacity-20">
                <Quote size={40} className="fill-current" />
              </div>
              
              <div className="mb-8">
                <p className="text-lg md:text-xl font-medium text-neutral-800 leading-relaxed">
                  "{review.quote}"
                </p>
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div>
                  <div className="font-bold text-neutral-900">{review.author}</div>
                  <div className="text-sm text-neutral-500">{review.role}</div>
                </div>
                <div className="flex text-yellow-400 space-x-0.5">
                   {[...Array(review.stars)].map((_, i) => (
                     <Star key={i} size={16} fill="currentColor" />
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;