import { Heart, Brain, GraduationCap, Trophy, Quote } from 'lucide-react';
import Reveal from './Reveal';

const factCards = [
  {
    icon: Heart,
    title: 'Active Coaching',
    body: '1-on-1 personalized physical coaching, nutritional planning, and form correction.',
  },
  {
    icon: Brain,
    title: 'Analytical Mindset',
    body: 'Data-driven tracking of lifts, body metrics, and programming macro splits.',
  },
  {
    icon: GraduationCap,
    title: 'Certified Expertise',
    body: 'Formally certified in fitness training, with ongoing education in exercise science and nutrition.',
  },
  {
    icon: Trophy,
    title: 'Consistency First',
    body: 'Advocate of standard routines. Compounding daily effort builds lasting strength and results.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">My Story</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">
            Strength Meets Discipline
          </p>
        </Reveal>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <Reveal as="div" className="lg:col-span-7 space-y-5 sm:space-y-6 text-(--ink) text-sm sm:text-base leading-relaxed sm:leading-loose font-light">
            <h3 className="text-xl sm:text-2xl font-semibold text-(--ink-strong)">Building Stronger Bodies. Building Better Habits.</h3>
            <p>
              I believe the human body is an intricate, interconnected system — one that requires
              regular maintenance, optimal inputs, and constant fine-tuning to reach peak performance.
            </p>
            <p>
              As a <strong className="text-(--ink-strong) font-medium">Certified Fitness Trainer</strong>,
              I help clients build physical resilience, clean up nutrition habits, and form lifetime
              habits of discipline through personalized coaching and consistent programming.
            </p>
            <p>
              Outside the gym, I also bring a background in{' '}
              <strong className="text-(--ink-strong) font-medium">software development</strong> — a
              discipline that sharpens the same analytical, detail-driven approach I bring to coaching.
            </p>
          </Reveal>

          <div className="lg:col-span-5">
            {factCards.map((card, i) => (
              <Reveal
                as="div"
                delay={(i % 4) + 1}
                key={card.title}
                className={`relative pl-14 text-left ${i !== factCards.length - 1 ? 'pb-8' : ''}`}
              >
                {i !== factCards.length - 1 && (
                  <span className="absolute left-5 top-10 bottom-0 w-px bg-(--border)" aria-hidden="true" />
                )}
                <div
                  className="absolute left-0 top-0 z-10 w-10 h-10 rounded-full bg-(--ink) text-(--bg) flex items-center justify-center"
                  aria-hidden="true"
                >
                  <card.icon className="w-4 h-4" />
                </div>
                <h4 className="text-sm text-(--ink-strong) font-semibold mb-1.5 pt-2">{card.title}</h4>
                <p className="text-xs text-(--muted) leading-relaxed">{card.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Philosophy Callout */}
        <Reveal
          as="div"
          className="p-5 sm:p-7 rounded-2xl glass-panel flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-8"
        >
          <div className="flex-1 text-left border-l-4 border-(--ink) pl-4">
            <Quote className="w-4 h-4 text-(--muted)/50 mb-2" aria-hidden="true" />
            <h4 className="text-xs uppercase tracking-widest font-mono text-(--muted) mb-2">My Core Philosophy</h4>
            <p className="text-sm sm:text-base text-(--ink) font-light italic leading-relaxed">
              &ldquo;Discipline in the gym becomes discipline in everyday life. Consistency is the only
              real formula for results — one rep, one habit, one day at a time.&rdquo;
            </p>
          </div>
          <div className="w-full md:w-auto shrink-0 rounded-xl bg-(--ink) text-(--bg) px-3 py-2.5 sm:px-4 sm:py-3 shadow-lg overflow-x-auto">
            <div className="flex items-center gap-1.5 mb-2" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-(--bg)/30" />
              <span className="w-2 h-2 rounded-full bg-(--bg)/30" />
              <span className="w-2 h-2 rounded-full bg-(--bg)/30" />
            </div>
            <code className="font-mono text-[11px] sm:text-xs whitespace-nowrap">
              Gains = sum(Daily_Efforts) * Consistency
            </code>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
