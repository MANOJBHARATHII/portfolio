import { useState } from 'react';
import {
  Atom,
  Binary,
  Blocks,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  Gauge,
  GitBranch,
  Grid2x2,
  HardDrive,
  Layers,
  LayoutDashboard,
  Leaf,
  LineChart,
  Link2,
  MessageSquareCode,
  Network,
  PlayCircle,
  Plug,
  Radar,
  Repeat,
  Search,
  Sparkles,
  Table2,
  Terminal,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { AccentColor, SkillCategoryId } from '../types';

function SkillIcon({ iconKey }: { iconKey: string }) {
  const props = { size: 17, strokeWidth: 2 };
  switch (iconKey) {
    case 'terminal':
      return <Terminal {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'braces':
      return <Braces {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'boxes':
      return <Boxes {...props} />;
    case 'plug':
      return <Plug {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'link':
      return <Link2 {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'brain':
      return <Cpu {...props} />;
    case 'message':
      return <MessageSquareCode {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'chart':
      return <LineChart {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    case 'harddrive':
      return <HardDrive {...props} />;
    case 'radar':
      return <Radar {...props} />;
    case 'grid':
      return <Grid2x2 {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'container':
      return <Container {...props} />;
    case 'gitbranch':
      return <GitBranch {...props} />;
    case 'play':
      return <PlayCircle {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'repeat':
      return <Repeat {...props} />;
    case 'atom':
      return <Atom {...props} />;
    case 'layout':
      return <LayoutDashboard {...props} />;
    case 'binary':
      return <Binary {...props} />;
    case 'blocks':
      return <Blocks {...props} />;
    case 'table':
      return <Table2 {...props} />;
    case 'sitemap':
      return <Network {...props} />;
    default:
      return <Code2 {...props} />;
  }
}

const accentBgMap: Record<AccentColor, string> = {
  lime: 'bg-lime text-ink',
  pink: 'bg-pink text-ink',
  purple: 'bg-purple text-white',
};

const accentHoverMap: Record<AccentColor, string> = {
  lime: 'hover:bg-lime/40',
  pink: 'hover:bg-pink/35',
  purple: 'hover:bg-purple/15',
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-white"
    >
      {/* Horizontal Header Strip (Reference-inspired) */}
      <div className="grid grid-cols-1 border-b-2 border-ink lg:grid-cols-12">
        <div className="skills-reveal flex flex-col justify-center border-b-2 border-ink bg-purple px-6 py-6 text-white lg:col-span-3 lg:border-b-0 lg:border-r-2 lg:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
            TECHNICAL ARSENAL
          </span>
          <h2 className="mt-1 text-3xl font-bold uppercase tracking-[-0.04em] sm:text-4xl">
            TECH STACK<span className="text-lime">.</span>
          </h2>
          <p className="mt-2 font-mono text-[11px] leading-relaxed text-white/85">
            Backend systems, Agentic AI workflows, Vector DBs, and Cloud DevOps.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-reveal flex flex-wrap items-center gap-2.5 bg-canvas px-6 py-5 lg:col-span-9 lg:px-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`border-2 border-ink px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-all ${
              selectedCategory === 'all'
                ? 'bg-ink text-lime shadow-[3px_3px_0_#7950F2]'
                : 'bg-white text-ink hover:bg-lime'
            }`}
          >
            All Categories ({skillCategories.reduce((acc, c) => acc + c.items.length, 0)})
          </button>

          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`border-2 border-ink px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-all ${
                  active
                    ? `${accentBgMap[cat.accent]} shadow-[3px_3px_0_#111111]`
                    : 'bg-white text-ink hover:bg-lime/50'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categorized Interactive Skill Cards */}
      <div className="bg-grid-pattern grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-2 xl:grid-cols-3">
        {visibleCategories.map((category) => (
          <article
            key={category.id}
            className="skills-reveal brutal-card flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3.5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">
                    {category.shortLabel}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">
                    {category.title}
                  </h3>
                </div>
                <span
                  className={`border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-bold ${accentBgMap[category.accent]}`}
                >
                  {String(category.items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 p-5">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className={`group inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-2 shadow-[2px_2px_0_#111111] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#111111] ${accentHoverMap[category.accent]}`}
                  >
                    <span className="text-ink transition-transform duration-150 group-hover:scale-110">
                      <SkillIcon iconKey={item.iconKey} />
                    </span>
                    <span className="text-xs font-semibold text-ink">{item.name}</span>
                    {item.levelNote && (
                      <span className="border border-ink bg-canvas px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-ink/80">
                        {item.levelNote}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
