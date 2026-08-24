import { ArrowRight, Dumbbell, Code2, Star } from 'lucide-react';
import Reveal from './Reveal';

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const offset = 80;
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = element.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}

const stats = [
  { icon: Dumbbell, value: '25+', label: 'Clients' },
  { icon: Code2, value: '3+', label: 'Years' },
  { icon: Star, value: '100%', label: 'Dedication' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center pt-32 pb-20 bg-grid-pattern"
    >
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-medium text-(--ink) mb-8">
          <span className="flex h-2 w-2 relative" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-(--ink) opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-(--ink)" />
          </span>
          <span>Open for Personal Training & Coaching</span>
        </div>

        {/* Headline */}
        <h1
          className="font-bold tracking-tight uppercase text-(--ink-strong) mb-6 leading-[1.1] whitespace-nowrap"
          style={{ fontSize: 'clamp(0.65rem, 4.2vw, 2.5rem)' }}
        >
          Performance. Discipline. Results.
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-(--muted) max-w-xl sm:max-w-2xl mx-auto mb-3 px-2 sm:px-0 leading-relaxed sm:leading-loose font-light">
          <span
            className="whitespace-nowrap inline-block"
            style={{ fontSize: 'clamp(0.62rem, 3.6vw, 1.125rem)' }}
          >
            Hi, I&apos;m <strong className="text-(--ink-strong) font-bold">Success Gurung</strong>, a{' '}
            <strong className="text-(--ink-strong) font-bold">Certified Fitness Trainer</strong>
          </span>{' '}
          and{' '}
          <strong className="text-(--ink-strong) font-bold">Calisthenics Athlete</strong>, combining
          structured coaching with bodyweight mastery to help individuals build strength, improve
          fitness, and develop lasting discipline.
        </p>
        <p
          className="flex items-center justify-center whitespace-nowrap gap-x-1.5 sm:gap-x-2.5 italic tracking-normal sm:tracking-wide text-(--ink-strong) font-medium max-w-xl sm:max-w-2xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0"
          style={{ fontSize: 'clamp(0.45rem, 2.4vw, 1rem)' }}
        >
          <span>Train with purpose.</span>
          <span className="text-(--muted) not-italic" aria-hidden="true">&middot;</span>
          <span>Stay consistent.</span>
          <span className="text-(--muted) not-italic" aria-hidden="true">&middot;</span>
          <span>Become the strongest version of yourself.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('contact')}
            className="w-auto px-5 py-2.5 rounded-lg text-sm font-semibold bg-(--ink) text-(--bg) shadow-[0_8px_20px_-8px_var(--shadow)] hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Start Your Journey
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>

          <button
            onClick={() => scrollToSection('services')}
            className="w-auto px-5 py-2.5 rounded-lg text-sm font-semibold border border-(--border-strong) bg-(--surface)/50 shadow-[0_8px_20px_-8px_var(--shadow)] hover:bg-(--surface) text-(--ink-strong) hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore My Programs
          </button>
        </div>
        {/* Stats Grid */}
        <Reveal
          as="div"
          className="flex flex-wrap justify-center items-start gap-x-10 sm:gap-x-14 gap-y-8 pt-10 border-t border-(--border)"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center px-3">
              <div className="flex justify-center items-center h-5 mb-2 text-(--ink)" aria-hidden="true">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-(--ink-strong) mb-1.5">{stat.value}</div>
              <div className="text-xs text-(--muted) uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
