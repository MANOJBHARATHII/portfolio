import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react';
import { profileData } from '../data/profile';

export function About() {
  const { education } = profileData;

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-12"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Neo-Brutalist Visual Stamp + Education */}
        <div className="about-anim space-y-6 lg:col-span-5">
          <div className="relative inline-flex w-full max-w-[300px] flex-col justify-between border-2 border-ink bg-lime p-6 shadow-brutal-lg sm:rotate-[-2deg]">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/75">
              ENGINEERING ETHOS
            </span>
            <div className="my-4 text-3xl font-bold uppercase leading-[0.98] tracking-[-0.04em] text-ink sm:text-4xl">
              THINK.
              <br />
              BUILD.
              <br />
              DEPLOY<span className="text-purple">.</span>
            </div>
            <div className="flex items-center justify-between border-t-2 border-ink pt-3 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
              <span>AI + BACKEND</span>
              <Sparkles size={16} className="text-purple" />
            </div>
          </div>

          {/* Education Card */}
          <div className="brutal-card bg-canvas p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-purple text-white">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-purple">
                    EDUCATION // {education.period}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold tracking-[-0.02em] text-ink">
                    {education.degree}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm text-ink/80">{education.institution}.</p>

            <div className="mt-4 flex items-center justify-between border-t-2 border-ink/15 pt-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/70">
                ACADEMIC SCORE
              </span>
              <span className="border-2 border-ink bg-lime px-3 py-1 font-mono text-xs font-bold text-ink">
                CGPA: {education.cgpa}
              </span>
            </div>
          </div>
        </div>

        {/* Right Narrative Column */}
        <div className="about-anim lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-purple">
            ABOUT ME // SOFTWARE &amp; AI ENGINEER
          </p>
          <h2 className="mt-2 text-3xl font-bold uppercase leading-[0.98] tracking-[-0.04em] text-ink sm:text-5xl">
            {profileData.aboutHeading}
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85">
            {profileData.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7">
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink/70">
              CORE FOCUS AREAS
            </p>
            <div className="flex flex-wrap gap-2.5">
              {profileData.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="border-2 border-ink bg-canvas px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-[2px_2px_0_#111111]"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2 bg-pink px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
            >
              <span>EXPLORE GITHUB REPOSITORIES</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
