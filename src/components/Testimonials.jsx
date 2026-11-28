import { useState, useCallback, useLayoutEffect, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

// Placeholder testimonials — swap in real client / colleague quotes.
const testimonials = [
  {
    name: 'Sudip Mahat',
    achievement: 'Fat to Lean Muscle',
    quote:
      "I came in wanting to lose fat, but I walked away with the most muscle I've ever built. Success's scientific approach to coaching is incredible — he calculated exactly what my caloric requirements were, and the habit systems he set up helped me stick to the plan even during intense sprints at work.",
    rating: 5,
  },
  {
    name: 'Indra Bahadur Thakuri',
    achievement: 'Healthy Weight Gain',
    quote:
      "I'd struggled for years to put on weight the healthy way. Success built me a structured strength and nutrition plan that actually worked — steady, consistent gains without the bloated, sluggish feeling I used to get from just eating more.",
    rating: 5,
  },
  {
    name: 'Dipesh Oli',
    achievement: 'Just Getting Started',
    quote:
      "I'm only a few weeks in, but Success has already set clear goals and a training plan I actually understand. The coaching is structured and personal from day one — excited to see where this journey goes.",
    rating: 5,
  },
  {
    name: 'Ashim Gurung',
    achievement: 'Motivation Back & Gaining Muscle',
    quote:
      "I'd completely lost my drive to train and my progress had stalled for months. Success got me back into a routine I actually look forward to, and with a proper training split and nutrition plan I'm finally putting on real muscle again.",
    rating: 5,
  },

];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [minHeight, setMinHeight] = useState(0);
  const measureRef = useRef(null);

  const goTo = useCallback((i) => {
    setIndex((i + testimonials.length) % testimonials.length);
  }, []);

  // Reserve enough height for the tallest quote so switching testimonials
  // doesn't shift the layout below the section.
  useLayoutEffect(() => {
    const measure = () => {
      const container = measureRef.current;
      if (!container) return;
      const heights = Array.from(container.children).map((el) => el.offsetHeight);
      setMinHeight(Math.max(...heights, 0));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">Testimonials</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">What People Say</p>
        </Reveal>

        <Reveal
          as="div"
          className="relative p-8 sm:p-10 rounded-2xl glass-card text-left"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client and collaborator testimonials"
        >
          <Quote className="absolute top-8 right-8 w-12 h-12 stroke-[1.5] text-(--border-strong)" aria-hidden="true" />

          {/* Hidden clones used only to measure the tallest testimonial so the
              visible card below never changes height when switching. */}
          <div ref={measureRef} className="invisible h-0 overflow-hidden" aria-hidden="true">
            {testimonials.map((t) => (
              <div key={t.name}>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-base sm:text-lg italic mb-8 leading-relaxed font-light max-w-2xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-(--border)">
                  <div>
                    <h4 className="text-sm font-semibold">{t.name}</h4>
                    <p className="text-xs">{t.role}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-(--border)">
                    {t.achievement}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div aria-live="polite" style={minHeight ? { minHeight } : undefined}>
            <div className="flex gap-1 text-(--ink) mb-6" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>

            <p className="text-base sm:text-lg text-(--ink) italic mb-8 leading-relaxed font-light max-w-2xl relative z-10">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-(--border)">
              <div>
                <h4 className="text-sm font-semibold text-(--ink-strong)">{current.name}</h4>
                <p className="text-xs text-(--muted)">{current.role}</p>
              </div>
              <span className="text-[10px] font-mono font-bold text-(--ink) px-2 py-0.5 rounded border border-(--border)">
                {current.achievement}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => goTo(index - 1)}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-(--border) flex items-center justify-center text-(--ink) hover:border-(--border-strong) hover:bg-(--surface) transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial from ${t.name}`}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === index ? 'w-6 bg-(--ink)' : 'w-2 bg-(--border-strong) hover:bg-(--muted)'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(index + 1)}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-(--border) flex items-center justify-center text-(--ink) hover:border-(--border-strong) hover:bg-(--surface) transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
