import { ArrowDownRight, Briefcase, CheckSquare } from 'lucide-react';
import { experienceData } from '../data/experience';

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Pink Editorial Rail */}
        <div className="bg-grid-dark-overlay flex flex-col justify-between border-b-2 border-ink bg-pink p-6 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r-2">
          <div>
            <span className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] shadow-[3px_3px_0_#111111]">
              <Briefcase size={13} />
              CAREER TIMELINE
            </span>
            <h2 className="mt-5 text-4xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ink sm:text-5xl">
              EXPERI-
              <br />
              ENCE<span className="text-white">.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/85">
              Hands-on industry internships across DevOps automation, cloud deployments on AWS, and
              production machine learning engineering.
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t-2 border-ink pt-4 font-mono text-xs font-bold uppercase tracking-[0.08em]">
            <span>02 INTERNSHIPS</span>
            <ArrowDownRight size={24} strokeWidth={2.2} />
          </div>
        </div>

        {/* Right Animated Timeline */}
        <div className="p-6 sm:p-10 lg:col-span-8 lg:p-12">
          <div className="relative pl-7 sm:pl-10">
            {/* Vertical Animated Line */}
            <div
              aria-hidden="true"
              className="timeline-progress-line absolute bottom-4 left-[9px] top-2 w-[3px] bg-ink sm:left-[11px]"
            />

            <div className="space-y-8">
              {experienceData.map((exp) => (
                <article
                  key={exp.id}
                  className="timeline-card-anim brutal-card relative p-5 sm:p-6"
                >
                  {/* Timeline Marker */}
                  <div
                    aria-hidden="true"
                    className={`timeline-marker-anim absolute -left-[29px] top-6 h-5 w-5 rounded-full border-[3px] border-ink sm:-left-[39px] ${
                      exp.accent === 'lime' ? 'bg-lime' : 'bg-pink'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink/15 pb-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-purple">
                      EXPERIENCE {exp.number} // {exp.period}
                    </span>
                    {exp.isCurrent && (
                      <span className="border-2 border-ink bg-lime px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
                        CURRENT
                      </span>
                    )}
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink/75">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <CheckSquare size={15} className="mt-0.5 shrink-0 text-purple" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-ink bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
