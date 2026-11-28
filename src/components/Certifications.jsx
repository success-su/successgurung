import {
  Award,
  ShieldCheck,
  HeartPulse,
  Salad,
  Activity,
  Flame,
  Code2,
  Terminal,
  GitBranch,
  Database,
  Cloud,
  Server,
  Network,
  Boxes,
  Dumbbell,
} from 'lucide-react';
import Reveal from './Reveal';

// Placeholder credentials — swap for your real certifications & issue dates.
const fitnessCertifications = [
  { icon: Award, label: 'NASM Certified Personal Trainer (CPT)' },
  { icon: Salad, label: 'ACE Fitness Nutrition Specialist' },
  { icon: HeartPulse, label: 'American Red Cross CPR / AED' },
  { icon: ShieldCheck, label: 'Precision Nutrition Level 1 Coach' },
  { icon: Flame, label: 'ISSA Strength & Conditioning' },
  { icon: Activity, label: 'Functional Movement Screening (FMS)' },
];

// Placeholder tech stack — swap for the tools you actually use.
const techStack = [
  { icon: Code2, label: 'JavaScript / TypeScript' },
  { icon: Boxes, label: 'React' },
  { icon: Server, label: 'Node.js' },
  { icon: Terminal, label: 'Python' },
  { icon: GitBranch, label: 'Git & GitHub' },
  { icon: Database, label: 'SQL & Databases' },
  { icon: Cloud, label: 'AWS / Cloud Infra' },
  { icon: Network, label: 'Linux & Networking' },
];

function BadgeGrid({ items }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {items.map((item, i) => (
        <Reveal
          as="div"
          delay={(i % 4) + 1}
          key={item.label}
          className="flex items-center gap-3 p-4 rounded-xl border border-(--border) bg-(--surface)/40 hover:border-(--border-strong) hover:bg-(--surface) transition-all duration-300"
        >
          <span
            className="w-9 h-9 shrink-0 rounded-lg border border-(--border) flex items-center justify-center text-(--ink)"
            aria-hidden="true"
          >
            <item.icon className="w-4 h-4" />
          </span>
          <span className="text-xs sm:text-sm font-medium text-(--ink) leading-tight">{item.label}</span>
        </Reveal>
      ))}
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">
            Credentials & Toolbox
          </h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">Certifications & Skills</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-widest text-(--ink-strong) mb-6">
              <Dumbbell className="w-4 h-4" aria-hidden="true" />
              Fitness Certifications
            </h3>
            <BadgeGrid items={fitnessCertifications} />
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-mono font-bold uppercase tracking-widest text-(--ink-strong) mb-6">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              Tech Stack & Tools
            </h3>
            <BadgeGrid items={techStack} />
          </div>
        </div>
      </div>
    </section>
  );
}
