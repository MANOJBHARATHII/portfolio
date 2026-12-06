import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profileData } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard permission is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="bg-grid-purple-overlay relative mx-auto w-full max-w-[1440px] overflow-hidden border-2 border-t-0 border-ink bg-purple px-6 py-14 text-white sm:px-10 sm:py-20 lg:px-12"
    >
      <div className="relative z-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
        {/* Left CTA Copy */}
        <div className="contact-anim lg:col-span-7">
          <span className="inline-block border-2 border-ink bg-lime px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0_#111111]">
            OPEN TO SDE &amp; AI/ML OPPORTUNITIES
          </span>

          <h2 className="mt-5 text-4xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            LET&apos;S BUILD SOMETHING <span className="text-lime">INTELLIGENT</span> TOGETHER
            <span className="text-pink">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
            Have an opportunity, an interesting project, or just want to connect? Let&apos;s talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profileData.email}`}
              className="brutal-btn inline-flex items-center gap-2.5 bg-lime px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
            >
              <Mail size={16} />
              <span>Email Me</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2.5 bg-white px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink hover:bg-pink"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-2.5 bg-white px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink hover:bg-pink"
            >
              <Github size={16} />
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Right Direct Contact Details Card */}
        <div className="contact-anim lg:col-span-5">
          <div className="border-2 border-ink bg-white p-6 text-ink shadow-[8px_8px_0_#111111]">
            <div className="mb-4 flex items-center justify-between border-b-2 border-ink pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-purple">
                DIRECT CHANNELS
              </span>
              <span className="border border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-bold">
                INDIA
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between gap-2 border-2 border-ink bg-canvas p-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex min-w-0 items-center gap-2.5 font-medium text-ink hover:text-purple"
                >
                  <Mail size={15} className="shrink-0 text-purple" />
                  <span className="truncate">{profileData.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 border border-ink bg-white px-2 py-1 text-[10px] font-bold uppercase hover:bg-lime"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <a
                href={`tel:+91${profileData.phone}`}
                className="flex items-center gap-2.5 border-2 border-ink bg-canvas p-3 font-medium text-ink transition-colors hover:bg-lime"
              >
                <Phone size={15} className="shrink-0 text-purple" />
                <span>{profileData.phone}</span>
              </a>

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-2 border-ink bg-canvas p-3 font-medium text-ink transition-colors hover:bg-lime"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Github size={15} className="shrink-0 text-purple" />
                  <span className="truncate">github.com/MANOJBHARATHII</span>
                </span>
                <ArrowUpRight size={14} className="shrink-0" />
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-2 border-ink bg-canvas p-3 font-medium text-ink transition-colors hover:bg-lime"
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Linkedin size={15} className="shrink-0 text-purple" />
                  <span className="truncate">linkedin.com/in/manoj-s-5a9779280</span>
                </span>
                <ArrowUpRight size={14} className="shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Geometric Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-6 select-none text-[180px] font-bold leading-none text-pink/40 sm:text-[230px]"
      >
        ✳
      </div>
    </section>
  );
}
