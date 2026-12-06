import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-white">
      <div className="flex flex-col items-center justify-between gap-4 px-5 py-5 sm:flex-row sm:px-8">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 border-2 border-ink bg-lime px-3.5 py-2 text-xs font-bold tracking-[0.08em] text-ink shadow-[3px_3px_0_#111111]"
        >
          <Code2 size={16} />
          <span>
            MANOJ<span className="text-ink/60">.DEV</span>
          </span>
        </a>

        <div className="text-center font-mono text-[11px] text-ink/80">
          <p className="font-medium text-ink">
            &ldquo;Building intelligent systems. Engineering the future.&rdquo;
          </p>
          <p className="mt-1 text-[10px] text-ink/60">© 2026 Manoj S. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="brutal-btn grid h-9 w-9 place-items-center bg-white text-ink hover:bg-lime"
          >
            <Github size={16} />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="brutal-btn grid h-9 w-9 place-items-center bg-white text-ink hover:bg-lime"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="brutal-btn grid h-9 w-9 place-items-center bg-white text-ink hover:bg-lime"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
