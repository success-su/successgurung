import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './icons';
import ProjectThumb from './ProjectThumb';
import Reveal from './Reveal';
import bmiWhrCover from '../assets/cover.png';
import bmiForm from '../assets/bmi.png';
import bmiResult from '../assets/bmi_cal.png';
import whrForm from '../assets/whr.png';
import whrResult from '../assets/whr_cal.png';

// Placeholder case studies — swap title/description/tags/links/thumbnail for real work.
const projects = [
  {
    title: 'BMI & WHR Calculator',
    date: 'Aug 2026',
    description:
      'A health app that calculates Body Mass Index and Waist-to-Hip Ratio from user inputs, with animated gauge results and risk-level readouts.',
    tags: ['React Native', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/success-su/BodyMetric',
    demo: '#',
    image: bmiWhrCover,
    gallery: [bmiForm, bmiResult, whrForm, whrResult],
    portrait: true,
  },
  {
    title: 'FlexLog: Gym Workout Tracker',
    description:
      'A React single-page app to log exercises, estimate 1-rep max dynamically, and chart workout consistency over time.',
    tags: ['React', 'Tailwind CSS', 'LocalStorage', 'Chart.js'],
    github: 'https://github.com/successgrg/flex-log',
    demo: '#',
  },
  {
    title: 'Macro-Sync Chrome Extension',
    description:
      'A Manifest V3 browser extension that maps nutrition entries from a food-tracking app and syncs them to a coach dashboard via the Sheets API.',
    tags: ['JavaScript', 'Chrome API', 'Google Sheets API'],
    github: 'https://github.com/successgrg/macro-sync-ext',
    demo: '#',
  },
  {
    title: 'Gym-Sync API',
    description:
      'An open-source serverless GraphQL endpoint delivering details on 300+ exercises, target muscle groups, and alternative movements.',
    tags: ['Node.js', 'GraphQL', 'Express', 'Vercel'],
    github: 'https://github.com/successgrg/gym-sync-api',
    demo: '#',
  },
];

// Hover-cycling thumbnail: shows `image` by default and, while hovered,
// steps through `gallery` on an interval. Falls back to the abstract
// ProjectThumb pattern when a project has no real screenshots.
function ProjectThumbnail({ project, seed }) {
  const [galleryIndex, setGalleryIndex] = useState(null);
  const intervalRef = useRef(null);

  const startCycling = () => {
    if (!project.gallery?.length) return;
    let i = 0;
    setGalleryIndex(0);
    intervalRef.current = setInterval(() => {
      i = (i + 1) % project.gallery.length;
      setGalleryIndex(i);
    }, 900);
  };

  const stopCycling = () => {
    clearInterval(intervalRef.current);
    setGalleryIndex(null);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const activeImage = galleryIndex === null ? project.image : project.gallery[galleryIndex];

  return (
    <div
      className={`relative aspect-5/3 overflow-hidden border-b border-(--border) ${
        project.image ? 'bg-(--surface-2)' : ''
      }`}
      onMouseEnter={startCycling}
      onMouseLeave={stopCycling}
    >
      {project.image ? (
        // Phone-shaped screenshots keep full content visible (nothing
        // cropped) but are framed like a device card — rounded, bordered,
        // shadowed — so they read as a placed screenshot, not a stretched fit.
        <div className="absolute inset-0 flex items-center justify-center p-3">
          <img
            key={activeImage}
            src={activeImage}
            alt={`Screenshot of ${project.title}`}
            className={`transition-transform duration-500 ease-out group-hover:scale-105 animate-fadeIn ${
              project.portrait
                ? 'h-full w-auto max-w-full object-contain rounded-lg border border-(--border) shadow-[0_10px_24px_-10px_var(--shadow)]'
                : 'w-full h-full object-contain'
            }`}
          />
        </div>
      ) : (
        <div className="absolute inset-0 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-out">
          <ProjectThumb seed={seed} />
        </div>
      )}
      {project.gallery?.length ? (
        <div className="absolute bottom-2 right-2 flex gap-1">
          {project.gallery.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                galleryIndex === i ? 'bg-(--ink-strong)' : 'bg-(--ink-strong)/30'
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

// Detail popup shown on "View Project" — mirrors the case-study modal at
// https://ankitagrg.com.np/: hero screenshot, title, date, full description,
// a "Technologies Used" tag list, and links out to the live site / source.
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto bg-(--bg)/80 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg my-8 sm:my-0 rounded-2xl border border-(--border) bg-(--bg-elevated) overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-(--bg)/70 backdrop-blur border border-(--border) flex items-center justify-center text-(--ink) hover:text-(--ink-strong) hover:border-(--border-strong) transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {project.image && (
          <div className="max-h-[60vh] overflow-hidden border-b border-(--border) bg-(--surface-2) flex items-center justify-center p-6">
            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              className="max-h-[52vh] w-auto max-w-full object-contain rounded-xl border border-(--border) shadow-[0_16px_32px_-12px_var(--shadow)]"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <h3 className="text-xl font-bold text-(--ink-strong)">{project.title}</h3>
          {project.date && (
            <p className="text-xs text-(--muted) font-mono mt-1">{project.date}</p>
          )}
          <p className="text-sm text-(--muted) leading-relaxed font-light mt-4">{project.description}</p>

          <div className="mt-6">
            <h4 className="text-xs text-(--muted) uppercase tracking-widest font-mono mb-3">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono text-(--ink) bg-(--surface) border border-(--border) px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-5 mt-8 pt-6 border-t border-(--border)">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-(--ink) hover:text-(--ink-strong) transition-colors flex items-center gap-1.5"
              aria-label="Visit live project"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-(--muted) hover:text-(--ink-strong) transition-colors flex items-center gap-1.5"
            >
              <GithubIcon className="w-4 h-4" aria-hidden="true" />
              Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-20 border-t border-(--border) relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-2">My Portfolio</h2>
          <p className="text-3xl sm:text-4xl font-bold text-(--ink-strong)">Projects & Case Studies</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              delay={(index % 4) + 1}
              key={project.title}
              className="rounded-2xl border border-(--border) bg-(--surface)/40 overflow-hidden group flex flex-col hover:border-(--border-strong) transition-colors duration-300"
            >
              <ProjectThumbnail project={project} seed={index} />

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-base font-semibold text-(--ink-strong) mb-2">{project.title}</h3>
                <p className="text-xs text-(--muted) leading-relaxed font-light mb-6 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono text-(--muted) bg-(--bg)/40 border border-(--border) px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-(--border)">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-(--muted) hover:text-(--ink-strong) transition-colors flex items-center gap-1.5"
                  >
                    <GithubIcon className="w-4 h-4" aria-hidden="true" />
                    Source
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-xs text-(--ink) hover:text-(--ink-strong) transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    View Project
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
