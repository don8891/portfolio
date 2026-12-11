import React from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { FileText, ArrowUpRight, GraduationCap, Award, Trophy } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About Section"
      className="relative min-h-screen w-full py-28 px-4 sm:px-8 lg:px-12 z-10 border-t border-hairline/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Giant Editorial Section Number & Title */}
        <div className="mb-14">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-mono text-xs tracking-editorial text-red-light uppercase font-semibold">
              01 // DOSSIER
            </span>
            <div className="h-px flex-1 bg-hairline/60" />
          </div>
          <h2 className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-normal text-cream uppercase">
            <span>ABOUT</span>
            <span className="text-red">DON</span>
          </h2>
        </div>

        {/* Large Pull-Quote */}
        <div className="mb-16 border-l-2 border-red pl-6 sm:pl-8 py-3">
          <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-cream/95 leading-snug max-w-4xl">
            “{PERSONAL_CONTENT.about.heading}”
          </p>
        </div>

        {/* Narrative & Profile Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio Narrative & Milestones */}
          <div className="lg:col-span-7 space-y-7 text-sm sm:text-base leading-relaxed text-cream/80">
            {PERSONAL_CONTENT.about.paragraphs.map((p, idx) => (
              <p key={idx} className="font-normal leading-relaxed">
                {p}
              </p>
            ))}

            <div className="pt-2 flex items-center gap-4">
              <a
                href={PERSONAL_CONTENT.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-xs font-mono font-semibold text-white tracking-widest uppercase transition-all duration-300 hover:brightness-110 shadow-sm"
              >
                <FileText className="h-4 w-4" />
                <span>Download Curriculum Vitae</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Recognition & Milestones */}
            <div className="pt-10 border-t border-hairline/60">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-muted mb-5">
                <Trophy className="h-4 w-4 text-red" />
                <span>Recognition // Milestones</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PERSONAL_CONTENT.milestones.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-hairline/60 bg-surface-warm p-5 transition-all duration-300 hover:border-red/40 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-sm font-bold text-cream font-display uppercase tracking-normal">
                          {item.title}
                        </h3>
                        <span className="text-[10px] font-mono text-red-light px-2.5 py-0.5 rounded-full border border-red/30 bg-red/10 font-semibold">
                          {item.organization}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-cream/70 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Small Portrait & Academic Journey */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Small Portrait Crop */}
            <div className="relative overflow-hidden rounded-2xl border border-hairline/60 bg-surface-card p-3 shadow-card-editorial">
              <div className="relative h-64 overflow-hidden rounded-xl bg-warm-black">
                <img
                  src={PERSONAL_CONTENT.cutoutImage}
                  alt="Don Johns Portrait"
                  width={500}
                  height={500}
                  className="h-full w-full object-contain object-bottom filter contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-cream font-bold">{PERSONAL_CONTENT.name}</span>
                </div>
              </div>
            </div>

            {/* Education Cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted">
                <GraduationCap className="h-4 w-4 text-red" />
                <span>Academic Record</span>
              </div>

              {PERSONAL_CONTENT.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-hairline/60 bg-surface-warm p-5 transition-all duration-300 hover:border-red/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xs sm:text-sm font-bold text-cream leading-snug">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-red-light font-semibold whitespace-nowrap">
                      <Award className="h-3 w-3" />
                      {edu.score}
                    </span>
                  </div>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed">{edu.institution}</p>
                  <div className="mt-3 pt-2.5 border-t border-hairline/60 text-[10px] font-mono text-muted flex justify-between">
                    <span>{edu.period}</span>
                    <span className="max-w-[210px] truncate">{edu.details}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
