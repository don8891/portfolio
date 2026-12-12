import React, { useEffect } from 'react';
import { Project } from '../data/content';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl bg-warm-black/85 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hairline/60 bg-surface-warm/95 p-6 sm:p-8 shadow-2xl shadow-red-rim backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Project Modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline/60 bg-surface-card text-muted transition-colors hover:border-red hover:bg-red hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Category & Status Pill */}
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-red/15 px-3 py-1 text-xs font-mono font-medium text-red border border-red/30 uppercase tracking-wider">
            {project.category === 'web' ? 'Full Stack Web' : 'AI / Machine Learning'}
          </span>
          {project.status && (
            <span className="rounded-full border border-red/40 bg-red/20 px-2.5 py-1 text-[10px] font-mono text-red font-bold uppercase tracking-wider">
              {project.status}
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <h2 id="modal-project-title" className="mt-3 text-2xl sm:text-3xl font-display font-bold text-cream">
          {project.title}
        </h2>
        <p className="mt-1 text-sm text-cream/80 font-medium">{project.tagline}</p>

        {/* Media Preview */}
        <div className="mt-5 overflow-hidden rounded-xl border border-hairline/60 bg-warm-black">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            width={600}
            height={300}
            className="w-full h-56 object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Detailed Narrative */}
        <div className="mt-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted">Overview & Architecture</h3>
          <p className="text-sm sm:text-base leading-relaxed text-cream/80">{project.description}</p>
        </div>

        {/* Key Features */}
        <div className="mt-6 space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-2">Key Features</h3>
          {project.features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-cream/90">
              <CheckCircle2 className="h-4 w-4 text-red shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Dataset if available */}
        {project.dataset && (
          <div className="mt-5 rounded-xl border border-hairline/60 bg-surface-card p-3">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-red mb-1">Dataset Benchmark</h4>
            <p className="text-xs text-cream/90">{project.dataset}</p>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mt-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted mb-2">Technologies Used</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-hairline/60 bg-warm-black px-3 py-1 text-xs font-mono text-cream/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3 pt-4 border-t border-hairline/60">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-xs font-semibold text-white shadow-red-rim hover:brightness-110 transition-all"
            >
              <span>Live Demonstration</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-hairline/60 bg-surface-card px-5 py-2.5 text-xs font-semibold text-cream hover:border-red/50 hover:text-white transition-all"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Inspect Repository</span>
          </a>
        </div>
      </div>
    </div>
  );
};
