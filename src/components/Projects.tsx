import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectItem } from '../types';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-canvas px-6 py-12 sm:px-10 sm:py-16 lg:px-12"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 border-b-2 border-ink pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-purple">
            SELECTED ENGINEERING WORK // 01 — 03
          </p>
          <h2 className="mt-2 text-4xl font-bold uppercase leading-[0.95] tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
            FEATURED <span className="text-purple">PROJECTS</span>
            <span className="text-pink">.</span>
          </h2>
        </div>

        <p className="max-w-sm font-mono text-xs leading-relaxed text-ink/75">
          Real-world Agentic AI, RAG pipelines, FastAPI backends, and deep learning systems deployed
          to production.
        </p>
      </div>

      {/* Featured Project Cards Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onViewProject={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-[3px] border-ink bg-white shadow-[8px_8px_0_#B8F45A]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-ink bg-lime p-5 sm:p-6">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                  PROJECT {selectedProject.number} // {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ink/80">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="grid h-10 w-10 shrink-0 place-items-center border-2 border-ink bg-white text-ink transition-colors hover:bg-pink"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-5 sm:p-6">
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-purple">
                  OVERVIEW
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {selectedProject.description}
                </p>
              </div>

              {/* Architecture Flow */}
              <div className="border-2 border-ink bg-canvas p-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  <Layers size={15} className="text-purple" />
                  <span>ARCHITECTURE PIPELINE</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedProject.architectureNodes.map((node, idx) => (
                    <div
                      key={node.label}
                      className="flex items-center justify-between border-2 border-ink bg-white px-3 py-2.5 shadow-[2px_2px_0_#111111]"
                    >
                      <div>
                        <div className="text-xs font-bold text-ink">{node.label}</div>
                        {node.sublabel && (
                          <div className="font-mono text-[10px] text-ink/70">{node.sublabel}</div>
                        )}
                      </div>
                      <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-bold">
                        0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Feature List */}
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-purple">
                  KEY CAPABILITIES &amp; IMPLEMENTATION
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 border border-ink/25 bg-canvas p-2.5 text-xs text-ink"
                    >
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-purple" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Badges */}
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-purple">
                  TECHNOLOGIES USED
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-ink bg-white px-3 py-1 font-mono text-xs font-medium text-ink shadow-[2px_2px_0_#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-3 border-t-2 border-ink pt-5">
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn inline-flex items-center gap-2 bg-purple px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-white"
                  >
                    <span>OPEN LIVE DEMO</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink hover:bg-lime"
                  >
                    <Github size={15} />
                    <span>VIEW GITHUB PROFILE</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
