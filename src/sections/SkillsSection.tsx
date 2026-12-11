import React from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { Layers, Terminal } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      aria-label="Capabilities Section"
      className="relative min-h-screen w-full py-28 px-4 sm:px-8 lg:px-12 z-10 border-t border-hairline/60"
    >
      <div className="max-w-7xl mx-auto">
        {/* Giant Editorial Header */}
        <div className="mb-14">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-mono text-xs tracking-editorial text-red-light uppercase font-semibold">
              02 // CAPABILITIES
            </span>
            <div className="h-px flex-1 bg-hairline/60" />
          </div>
          <h2 className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-normal text-cream uppercase">
            <span>SELECTED</span>
            <span className="text-red">CAPABILITIES</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted font-medium max-w-xl leading-relaxed">
            Technologies and tools I use to build intelligent software and digital experiences.
          </p>
        </div>

        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {PERSONAL_CONTENT.skills.map((cluster) => (
            <div
              key={cluster.title}
              className="rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-7 transition-all duration-300 hover:border-red/50 shadow-card-editorial flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-hairline/60 pb-3 mb-5">
                  <span className="font-mono text-[10px] text-red-light tracking-widest uppercase font-bold">
                    {cluster.index} //
                  </span>
                  <span className="font-mono text-[10px] text-muted tracking-wider">
                    {cluster.skills.length} TECHS
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-cream tracking-normal uppercase mb-2">
                  {cluster.title}
                </h3>
                <p className="text-[11px] text-muted font-mono mb-6 leading-relaxed">
                  {cluster.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-hairline/60 bg-surface-card px-3 py-1.5 text-xs font-mono text-cream/90 transition-all duration-200 hover:border-red/60 hover:bg-[#781010]/30 hover:text-white hover:-translate-y-0.5 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Core Computer Science Section */}
        <div className="mt-12 rounded-2xl border border-hairline/60 bg-surface-warm p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-muted mb-5">
            <Terminal className="h-4 w-4 text-red" />
            <span>Core Computer Science Foundations</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {PERSONAL_CONTENT.coreCS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-hairline/60 bg-warm-black px-4 py-2 text-xs font-mono text-cream/90 transition-all duration-200 hover:border-red hover:text-white"
              >
                <Layers className="h-3.5 w-3.5 text-red" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
