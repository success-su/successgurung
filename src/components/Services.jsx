import { Dumbbell, UtensilsCrossed, Calendar, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const fitnessServices = [
  {
    icon: Dumbbell,
    title: 'Hypertrophy & Strength Training',
    description:
      'Custom programming tailored for muscle hypertrophy, athletic performance, or body recomposition. Workouts adjusted to your equipment availability (home or gym).',
  },
  {
    icon: UtensilsCrossed,
    title: 'Custom Nutritional Programming',
    description:
      'Calculated calorie and macronutrient allocations matching your metabolic demands, lifestyle, and targets. Flexible meal frameworks, no restrictive diets.',
  },
  {
    icon: Calendar,
    title: '1-on-1 Online Coaching',
    description:
      'Weekly interactive check-ins, routine auditing, biofeedback analysis (sleep, stress, fatigue), video form breakdowns, and direct messaging support.',
  },
];

function ServiceRow({ service, index, delay }) {
  return (
    <Reveal
      as="div"
      delay={delay}
      className={`group py-8 sm:py-10 ${index !== 0 ? 'border-t border-(--border)' : ''}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
        <span
          className="text-4xl sm:text-5xl font-bold text-(--border) group-hover:text-(--ink-strong) transition-colors duration-300 leading-none tabular-nums shrink-0"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-lg bg-(--ink) text-(--bg) flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <service.icon className="w-4 h-4" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-(--ink-strong)">{service.title}</h3>
          </div>
          <p className="text-sm text-(--muted) leading-relaxed font-light sm:max-w-xl">{service.description}</p>
        </div>

        <a
          href="#contact"
          aria-label={`Learn more about ${service.title}`}
          className="shrink-0 self-start sm:self-center w-11 h-11 rounded-full border border-(--border-strong) flex items-center justify-center text-(--ink) group-hover:bg-(--ink) group-hover:text-(--bg) group-hover:border-(--ink) transition-all duration-300"
        >
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
        </a>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">My Services</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">How I Can Help You</p>
        </Reveal>

        {/* Content List */}
        <div className="rounded-2xl glass-card px-6 sm:px-10">
          {fitnessServices.map((service, index) => (
            <ServiceRow service={service} index={index} delay={(index % 4) + 1} key={service.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
