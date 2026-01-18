import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const Testimonials = () => {
  const reviews = [
    { 
      quote: "Nuvetic didn't just build our app; they fixed our entire engineering culture. The code quality is immaculate.", 
      author: "Sarah Jenkins", 
      role: "CTO, FinStart Inc.",
      company: "FinStart",
      rating: 5
    },
    { 
      quote: "Most agencies give you a team of juniors. Nuvetic gave us senior architects who challenged our assumptions and saved us months.", 
      author: "David Chen", 
      role: "Founder, ScaleUp Logistics",
      company: "ScaleUp",
      rating: 5
    },
    { 
      quote: "The transparency was refreshing. We knew exactly what was happening every sprint. Delivered on time and under budget.", 
      author: "Elena Rodriguez", 
      role: "VP Product, HealthHub",
      company: "HealthHub",
      rating: 5
    },
    {
      quote: "We needed a partner who understood both the technical depth and business constraints. Nuvetic delivered a solution that scaled beautifully.",
      author: "Marcus Thompson",
      role: "Head of Engineering, DataFlow",
      company: "DataFlow",
      rating: 5
    },
    {
      quote: "Security was our top priority. Nuvetic's approach to secure-by-default engineering gave us confidence from day one.",
      author: "Lisa Wang",
      role: "CISO, SecureOps",
      company: "SecureOps",
      rating: 5
    },
    {
      quote: "The team's ability to translate complex requirements into clean, maintainable code is exceptional. Best engineering partner we've worked with.",
      author: "James Patterson",
      role: "Product Lead, CloudSync",
      company: "CloudSync",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToSlide = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  // Calculate visible reviews (show 3 on desktop, 1 on mobile)
  const getVisibleReviews = () => {
    const visibleCount = window.innerWidth >= 768 ? 3 : 1;
    const visible = [];
    for (let i = 0; i < visibleCount; i++) {
      visible.push(reviews[(currentIndex + i) % reviews.length]);
    }
    return visible;
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-6">
        <SectionHeading 
          badge="Testimonials" 
          title="Trusted by Technical Leaders" 
          subtitle="We are the engineering partner you've been looking for." 
        />
        
        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-12 h-12 rounded-full bg-slate-900 border border-white/10 hover:border-indigo-500/50 hover:bg-slate-800 transition-all flex items-center justify-center text-white group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} className="group-hover:text-indigo-400 transition-colors" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-12 h-12 rounded-full bg-slate-900 border border-white/10 hover:border-indigo-500/50 hover:bg-slate-800 transition-all flex items-center justify-center text-white group"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} className="group-hover:text-indigo-400 transition-colors" />
          </button>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6 overflow-hidden">
            {getVisibleReviews().map((r, i) => (
              <div 
                key={`${r.author}-${i}`}
                className="bg-slate-900/50 p-8 rounded-2xl border border-white/5 relative hover:border-indigo-500/30 transition-all duration-300 animate-fadeIn"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote size={48} className="text-indigo-400" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 text-amber-400 mb-6 relative z-10">
                  {[...Array(r.rating)].map((_, star) => (
                    <Star key={star} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-300 text-lg italic mb-8 relative z-10 leading-relaxed">
                  "{r.quote}"
                </p>

                {/* Author Info */}
                <div className="relative z-10 flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {r.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <div>
                    <div className="text-white font-semibold">{r.author}</div>
                    <div className="text-slate-500 text-sm">{r.role}</div>
                  </div>
                </div>

                {/* Company Badge */}
                <div className="mt-4 inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs">
                  {r.company}
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-8 h-2 bg-indigo-500'
                    : 'w-2 h-2 bg-slate-700 hover:bg-slate-600'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="text-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-slate-500 text-xs hover:text-slate-400 transition-colors"
            >
              {isAutoPlaying ? '⏸ Pause auto-play' : '▶ Resume auto-play'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
