import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { GithubIcon } from './icons';
import ProjectThumb from './ProjectThumb';
import Reveal from './Reveal';
import bmiWhrCover from '../assets/cover.png';
import bmiForm from '../assets/bmi.png';
import bmiResult from '../assets/bmi_cal.png';
import whrForm from '../assets/whr.png';
import whrResult from '../assets/whr_cal.png';
import movemetricHero from '../assets/movemetric_1.png';
import movemetricHowItWorks from '../assets/movemetric_2.png';
import movemetric3 from '../assets/movemetric_3.png';
import movemetric4 from '../assets/movemetric_4.png';
import flexLog1 from '../assets/Flexlog_1.png';
import flexLog2 from '../assets/Flexlog_2.png';
import flexLog3 from '../assets/Flexlog_3.png';

// Placeholder case studies — swap title/description/tags/links/thumbnail for real work.
const projects = [
  {
    title: 'MoveMetric',
    summary: 'Tracks joint angles via webcam and grades each workout set\'s form automatically.',
    description:
      'A movement-tracking web app for trainers, PTs, and coaches — real-time webcam pose detection measures joint angles per rep, auto-detects reps, and grades each set A–F on depth, posture, and consistency, logging results per client over time.',
    tags: ['React', 'MediaPipe (Computer Vision)', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/ankitagrg/MoveMetric',
    demo: '#',
    image: movemetricHero,
    gallery: [movemetricHero, movemetricHowItWorks, movemetric3, movemetric4],
  },
  {
    title: 'BodyMetric: BMI & WHR Calculator',
    summary: 'Calculates Body Mass Index and Waist-to-Hip Ratio with animated gauge results instantly.',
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
    summary: 'Logs exercises, estimates one-rep max, and charts workout consistency trends over time.',
    description:
      'A React single-page app to log exercises, estimate 1-rep max dynamically, and chart workout consistency over time.',
    tags: ['React', 'Tailwind CSS', 'LocalStorage', 'Chart.js'],
    github: 'https://github.com/success-su/FlexLog',
    demo: '#',
    image: flexLog1,
    gallery: [flexLog1, flexLog2, flexLog3],
    portrait: true,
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
      className={`relative aspect-5/3 overflow-hidden ${project.image ? 'bg-(--bg-elevated)' : ''}`}
      onMouseEnter={startCycling}
      onMouseLeave={stopCycling}
    >
      {project.image ? (
        project.portrait ? (
          // Phone-shaped screenshots keep full content visible (nothing
          // cropped) but are framed like a device card — rounded, bordered,
          // shadowed — so they read as a placed screenshot, not a stretched fit.
          <div className="absolute inset-0 flex items-center justify-center p-3">
            <img
              key={activeImage}
              src={activeImage}
              alt={`Screenshot of ${project.title}`}
              className="transition-transform duration-500 ease-out group-hover:scale-105 animate-fadeIn h-full w-auto max-w-full object-contain rounded-lg border border-(--border) shadow-[0_10px_24px_-10px_var(--shadow)]"
            />
          </div>
        ) : (
          // Landscape screenshots fill the full card edge-to-edge, cropped
          // to the thumbnail's aspect ratio like a real preview image.
          <img
            key={activeImage}
            src={activeImage}
            alt={`Screenshot of ${project.title}`}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 animate-fadeIn"
          />
        )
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
          project.portrait ? (
            <div className="max-h-[60vh] overflow-hidden border-b border-(--border) bg-(--surface-2) flex items-center justify-center p-6">
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                className="max-h-[52vh] w-auto max-w-full object-contain rounded-xl border border-(--border) shadow-[0_16px_32px_-12px_var(--shadow)]"
              />
            </div>
          ) : (
            <div className="max-h-[60vh] aspect-video overflow-hidden border-b border-(--border) bg-(--surface-2)">
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )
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
    <section id="projects" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">My Portfolio</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">Projects & Case Studies</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              delay={(index % 4) + 1}
              key={project.title}
              className="rounded-2xl border border-(--border) bg-(--bg-elevated) overflow-hidden group flex flex-col hover:border-(--border-strong) transition-colors duration-300"
            >
              <ProjectThumbnail project={project} seed={index} />

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-base font-semibold text-(--ink-strong) mb-1 flex items-center gap-2">
                  {project.emoji && <span aria-hidden="true">{project.emoji}</span>}
                  {project.title}
                </h3>
                {project.date && (
                  <p className="text-xs text-(--muted) font-mono mb-3">{project.date}</p>
                )}
                <p className="text-xs text-(--muted) leading-relaxed font-light mb-6 flex-1">
                  {project.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="self-start text-xs font-medium text-(--ink) hover:text-(--ink-strong) transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  View Project
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
