import { ArrowDown, ArrowRight, Cpu, Github, Layers, Linkedin, Mail, Sparkles, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';

export function Hero() {
  const { codeSnippet } = profileData;

  return (
    <section
      id="home"
      className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN */}
        <div className="bg-grid-pattern flex flex-col justify-center border-b-2 border-ink px-6 py-10 sm:px-10 sm:py-12 lg:col-span-7 lg:border-b-0 lg:border-r-2 lg:px-12 lg:py-16">
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] shadow-[3px_3px_0_#111111]">
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-lime" />
              {profileData.heroLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-purple px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white shadow-[3px_3px_0_#111111]">
              <Sparkles size={13} className="text-lime" />
              {profileData.heroAccentTitle}
            </span>
          </div>

          <h1 className="hero-stagger mb-5 text-[2.6rem] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ink sm:text-[3.7rem] xl:text-[4.5rem]">
            <span className="block">{profileData.heroHeadingLines[0]}</span>
            <span className="outline-display block">{profileData.heroHeadingLines[1]}</span>
            <span className="block">
              {profileData.heroHeadingLines[2]}
              <span className="text-pink">.</span>
            </span>
            <span className="mt-2 inline-block border-2 border-ink bg-lime px-3 py-1 text-lg font-bold tracking-[-0.02em] text-ink shadow-[4px_4px_0_#111111] sm:text-2xl">
              &amp; <span className="text-purple">AI / ML</span> ENGINEER
            </span>
          </h1>

          <p className="hero-stagger mb-3 font-mono text-xs font-medium uppercase tracking-[0.06em] text-purple sm:text-sm">
            {profileData.heroPositioning}
          </p>

          <p className="hero-stagger mb-7 max-w-xl text-sm leading-relaxed text-ink/80 sm:text-base">
            {profileData.heroDescription}
          </p>

          {/* CTAs */}
          <div className="hero-stagger mb-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="brutal-btn inline-flex min-h-[48px] items-center gap-3 bg-lime px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink"
            >
              <span>VIEW MY PROJECTS</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
            <a
              href={profileData.resumeUrl}
              download="Manoj_S_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex min-h-[48px] items-center gap-3 bg-white px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink hover:bg-pink"
            >
              <span>DOWNLOAD RESUME</span>
              <ArrowDown size={16} strokeWidth={2.2} />
            </a>
          </div>

          {/* Social Links & Keywords */}
          <div className="hero-stagger flex flex-col gap-5 border-t-2 border-ink/15 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/70">
                CONNECT //
              </span>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="brutal-btn inline-flex items-center gap-2 bg-white px-3.5 py-2 font-mono text-[11px] font-medium hover:bg-lime"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="brutal-btn inline-flex items-center gap-2 bg-white px-3.5 py-2 font-mono text-[11px] font-medium hover:bg-lime"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Send Email"
                className="brutal-btn inline-flex items-center gap-2 bg-white px-3.5 py-2 font-mono text-[11px] font-medium hover:bg-lime"
              >
                <Mail size={15} />
                <span>Email</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {profileData.keywords.slice(0, 5).map((kw) => (
                <span
                  key={kw}
                  className="border border-ink/40 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/80"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Creative Developer Showcase + Floating Code Card */}
        <div className="hero-visual-panel bg-grid-dark-overlay relative flex min-h-[470px] flex-col items-center justify-center overflow-hidden bg-pink p-6 sm:p-10 lg:col-span-5">
          {/* Top corner metadata */}
          <div className="absolute left-5 top-5 z-10 flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] shadow-[3px_3px_0_#111111]">
            <Cpu size={13} />
            <span>AGENTIC AI + BACKEND</span>
          </div>

          <div className="absolute right-5 top-5 z-10 border-2 border-ink bg-lime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] shadow-[3px_3px_0_#111111]">
            CHENNAI · IN
          </div>

          {/* Rotating geometric orbit */}
          <div
            aria-hidden="true"
            className="hero-orbit pointer-events-none absolute h-[340px] w-[340px] rounded-full border-2 border-dashed border-ink/40 sm:h-[400px] sm:w-[400px]"
          >
            <span className="absolute left-10 top-6 h-4 w-4 rounded-full border-2 border-ink bg-purple" />
            <span className="absolute bottom-12 right-6 h-4 w-4 rounded-full border-2 border-ink bg-lime" />
            <span className="absolute left-[-8px] top-1/2 h-3.5 w-3.5 rounded-full border-2 border-ink bg-white" />
          </div>

          {/* Central Abstract Developer Monogram / Architecture Card */}
          <div className="relative z-10 mb-14 w-full max-w-[300px] border-[3px] border-ink bg-canvas p-3 shadow-[10px_10px_0_#B8F45A] sm:mb-16">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.1em]">
              <span>MANOJ S</span>
              <span>PROFILE // SDE-AI</span>
            </div>

            <div className="relative h-56 overflow-hidden border-2 border-ink bg-[#111111] text-white">
              <img
                src="/manoj-profile.png"
                alt="Portrait of Manoj S"
                className="absolute inset-x-0 top-0 h-[148px] w-full object-cover object-[center_28%]"
              />

              {/* Subtle internal grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(#B8F45A 1px, transparent 1px), linear-gradient(90deg, #B8F45A 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 z-10 flex h-[76px] flex-col items-center justify-center bg-[#111111] px-3">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-lime">
                  <Terminal size={12} />
                  <span>PYTHON · FASTAPI · LANGGRAPH</span>
                </div>

                <div className="mt-1 flex gap-2">
                  <span className="border border-white/30 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/90">
                    RAG
                  </span>
                  <span className="border border-white/30 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/90">
                    DOCKER
                  </span>
                  <span className="border border-white/30 bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/90">
                    AWS
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.06em]">
              <span className="flex items-center gap-1.5">
                <Layers size={12} className="text-purple" />
                SYSTEMS ARCHITECT
              </span>
              <span className="bg-ink px-1.5 py-0.5 text-[9px] text-lime">2026</span>
            </div>
          </div>

          {/* Floating Code Editor Card */}
          <div className="hero-code-card relative z-20 -mt-20 ml-auto w-full max-w-[300px] border-2 border-ink bg-purple p-4 text-white shadow-brutal-md sm:absolute sm:bottom-6 sm:right-6 sm:mt-0">
            <div className="mb-3 flex items-center gap-1.5 border-b border-white/30 pb-2.5">
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-pink" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-lime" />
              <span className="h-2.5 w-2.5 rounded-full border border-ink bg-white" />
              <span className="ml-auto font-mono text-[10px] text-white/85">developer.ts</span>
            </div>
            <pre className="overflow-x-auto font-mono text-[11px] leading-[1.65] text-white">
              <code>
                <span className="text-pink">const</span> developer = {'{\n'}
                {'  '}name: <span className="text-lime">"{codeSnippet.name}"</span>,{'\n'}
                {'  '}role: <span className="text-lime">"{codeSnippet.role}"</span>,{'\n'}
                {'  '}backend: <span className="text-lime">"{codeSnippet.backend}"</span>,{'\n'}
                {'  '}ai: <span className="text-lime">"{codeSnippet.ai}"</span>,{'\n'}
                {'  '}focus: <span className="text-lime">"{codeSnippet.focus}"</span>
                {'\n}'};
              </code>
            </pre>
            <div className="mt-3 flex items-center gap-2 border-t border-white/25 pt-2 font-mono text-[10px] tracking-[0.08em] text-white/90">
              <span className="h-2 w-2 rounded-full bg-lime" />
              <span>READY TO BUILD &amp; SHIP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
