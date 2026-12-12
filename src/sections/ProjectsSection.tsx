import React, { useState } from 'react';
import { PERSONAL_CONTENT, Project } from '../data/content';
import { ProjectModal } from '../components/ProjectModal';
import { ArrowUpRight, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'web'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const displayedProjects =
    filter === 'all'
      ? PERSONAL_CONTENT.projects
      : PERSONAL_CONTENT.projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      aria-label="Engineered Systems"
      className="relative min-h-screen w-full py-28 px-4 sm:px-8 lg:px-12 z-10 border-t border-hairline/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Giant Editorial Header with Intentional Spacing */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-baseline gap-4 mb-3">
              <span className="font-mono text-xs tracking-editorial text-red-light uppercase font-semibold">
                04 // PORTFOLIO
              </span>
              <div className="h-px w-24 bg-hairline/60" />
            </div>
            <h2 className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-normal text-cream uppercase">
              <span>SELECTED</span>
              <span className="text-red">WORK</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 rounded-full border border-hairline/60 bg-surface-warm p-1.5 self-start md:self-end">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-full px-5 py-2 text-xs font-mono uppercase tracking-widest transition-all ${
                filter === 'all' ? 'bg-red text-white font-bold' : 'text-muted hover:text-cream'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setFilter('ai')}
              className={`rounded-full px-5 py-2 text-xs font-mono uppercase tracking-widest transition-all ${
                filter === 'ai' ? 'bg-red text-white font-bold' : 'text-muted hover:text-cream'
              }`}
            >
              AI / ML
            </button>
          </div>
        </div>

        {/* Big Editorial Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              data-cursor="view"
              onClick={() => setSelectedProject(project)}
              className="group relative flex flex-col justify-between rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-8 shadow-card-editorial cursor-pointer transition-all duration-300 hover:border-red hover:shadow-red-rim"
            >
              <div>
                {/* Project Number & Status/Category Pill */}
                <div className="flex items-center justify-between border-b border-hairline/60 pb-4 mb-5">
                  <span className="font-display text-3xl font-bold text-red tracking-normal">
                    #{project.number}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.status && (
                      <span className="rounded-full border border-red/40 bg-red/15 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-red-light font-bold">
                        {project.status}
                      </span>
                    )}
                    <span className="rounded-full border border-hairline/60 bg-surface-card px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-cream/90">
                      {project.category === 'ai' ? 'AI / ML' : 'Full-Stack'}
                    </span>
                  </div>
                </div>

                {/* Media Image Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-hairline/60 bg-warm-black mb-5">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    width={400}
                    height={220}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-transparent to-transparent opacity-60" />
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display text-2xl font-bold text-cream group-hover:text-red transition-colors tracking-normal">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs text-muted line-clamp-2 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Key Features Preview */}
                <div className="mt-5 space-y-2 border-t border-hairline/60 pt-4 text-xs font-sans">
                  {project.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-cream/80">
                      <CheckCircle2 className="h-4 w-4 text-red shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline/60 bg-surface-card px-2.5 py-1 text-[11px] font-mono text-cream/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-8 flex items-center justify-between border-t border-hairline/60 pt-4 text-xs font-mono text-muted">
                <span className="flex items-center gap-1.5 group-hover:text-cream transition-colors">
                  <span>Inspect Spec</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-red" />
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-full text-muted hover:text-cream transition-colors"
                    aria-label={`GitHub repo for ${project.title}`}
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-full text-muted hover:text-red transition-colors"
                      aria-label={`Live demo for ${project.title}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal View */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
