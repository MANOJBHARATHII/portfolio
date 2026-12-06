import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Eye, Github, Layers, ShieldCheck, Workflow } from 'lucide-react';
import { AccentColor, ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  onViewProject: (project: ProjectItem) => void;
}

const headerBgMap: Record<AccentColor, string> = {
  pink: 'bg-pink',
  lime: 'bg-lime',
  purple: 'bg-purple',
};

const badgeToneMap: Record<NonNullable<ProjectItem['architectureNodes'][number]['tone']>, string> = {
  dark: 'bg-ink text-lime border-ink',
  lime: 'bg-lime text-ink border-ink',
  pink: 'bg-pink text-ink border-ink',
  purple: 'bg-purple text-white border-ink',
  white: 'bg-white text-ink border-ink',
};

function ProjectDiagramIcon({ id }: { id: string }) {
  if (id === 'care-companion') return <ShieldCheck size={20} />;
  if (id === 'breeds-ai') return <Cpu size={20} />;
  return <Workflow size={20} />;
}

export function ProjectCard({ project, onViewProject }: ProjectCardProps) {
  const isPurpleHeader = project.accent === 'purple';

  return (
    <article className="project-card-anim brutal-card group flex flex-col overflow-hidden">
      {/* Architecture-Inspired Visual Thumbnail */}
      <div
        className={`relative border-b-2 border-ink p-5 sm:p-6 ${headerBgMap[project.accent]} bg-grid-dark-overlay`}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_#111111]">
            PROJECT {project.number}
          </span>
          <span
            className={`font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
              isPurpleHeader ? 'text-white' : 'text-ink'
            }`}
          >
            {project.category}
          </span>
        </div>

        {/* Custom Architecture Diagram Card (scales smoothly on hover) */}
        <div className="border-2 border-ink bg-canvas p-4 shadow-[6px_6px_0_#111111] transition-transform duration-300 group-hover:scale-[1.02]">
          <div className="mb-3 flex items-center justify-between border-b border-ink/20 pb-2">
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
              <ProjectDiagramIcon id={project.id} />
              <span>SYSTEM ARCHITECTURE</span>
            </div>
            <span className="font-mono text-[9px] text-ink/60">PRODUCTION FLOW</span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {project.architectureNodes.map((node, idx) => (
              <div
                key={node.label}
                className={`relative flex flex-col justify-between border-2 p-2.5 ${
                  badgeToneMap[node.tone ?? 'white']
                }`}
              >
                <span className="font-mono text-[9px] opacity-75">0{idx + 1}</span>
                <div className="mt-1">
                  <div className="text-xs font-bold leading-tight">{node.label}</div>
                  {node.sublabel && (
                    <div className="mt-0.5 font-mono text-[9px] opacity-85">{node.sublabel}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 border-t border-ink/15 pt-2 font-mono text-[10px] text-ink/75">
            <Layers size={12} className="shrink-0 text-purple" />
            <span className="truncate">{project.architectureSummary}</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-purple">
            {project.subtitle}
          </p>
          <h3 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-ink">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/80">{project.description}</p>

          {/* Tech Stack Badges */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border-2 border-ink bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Key Features Preview */}
          <ul className="mt-5 space-y-1.5 border-t-2 border-ink/10 pt-4">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-ink/80">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-purple" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-ink/15 pt-5">
          <button
            type="button"
            onClick={() => onViewProject(project)}
            className="brutal-btn inline-flex items-center gap-2 bg-lime px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink"
          >
            <Eye size={14} />
            <span>VIEW PROJECT</span>
            <ArrowRight size={14} />
          </button>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="brutal-btn inline-flex items-center gap-1.5 bg-purple px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-white"
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight size={14} />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`GitHub profile for ${project.title}`}
              className="brutal-btn inline-flex items-center gap-1.5 bg-white px-3.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink hover:bg-pink"
            >
              <Github size={14} />
              <span>GITHUB</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
