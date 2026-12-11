import React from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      aria-label="Professional Experience"
      className="relative min-h-screen w-full py-28 px-4 sm:px-8 lg:px-12 z-10 border-t border-hairline/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Giant Editorial Header with Intentional Spacing */}
        <div className="mb-16">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-mono text-xs tracking-editorial text-red-light uppercase font-semibold">
              03 // EXPERIENCE
            </span>
            <div className="h-px flex-1 bg-hairline/60" />
          </div>
          
          <h2 className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-normal text-cream uppercase">
            <span>WHERE</span>
            <span>I'VE</span>
            <span className="text-red">BUILT</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-muted max-w-xl leading-relaxed">
            Hands-on software and machine learning engineering experience in professional industry environments.
          </p>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative border-l border-hairline/60 pl-6 sm:pl-10 md:pl-12 ml-3 sm:ml-6 space-y-12">
          {PERSONAL_CONTENT.experience.map((item) => (
            <div key={item.number} className="relative group">
              {/* Timeline Node Marker accurately aligned with top header */}
              <div className="absolute -left-[31px] sm:-left-[47px] md:-left-[55px] top-6 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-warm-black border-2 border-red shadow-[0_0_10px_rgba(200,32,31,0.6)] group-hover:scale-125 transition-transform">
                <div className="h-1.5 w-1.5 rounded-full bg-cream" />
              </div>

              {/* Experience Card with Generous Internal Padding */}
              <div className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-red/50 shadow-card-editorial">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-hairline/60 pb-5 mb-6">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-red-light font-bold tracking-widest uppercase">
                      PHASE {item.number} // INDUSTRY INTERNSHIP
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream tracking-normal uppercase">
                      {item.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm text-cream/90 font-medium">
                      <span className="font-bold text-cream text-sm sm:text-base">{item.organization}</span>
                      <span className="text-muted">•</span>
                      <span className="flex items-center gap-1.5 text-muted text-xs">
                        <MapPin className="h-3.5 w-3.5 text-red" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-muted bg-surface-card px-3.5 py-1.5 rounded-full border border-hairline/60 self-start shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-red" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Highlights List with generous spacing */}
                <div className="space-y-3">
                  {item.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-cream/85 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-red shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Tags with breathing room */}
                <div className="mt-8 flex flex-wrap gap-2 pt-5 border-t border-hairline/60">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-hairline/60 bg-warm-black px-3.5 py-1 text-[11px] font-mono text-muted uppercase tracking-wider"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
