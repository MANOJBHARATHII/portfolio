import { Award, BadgeCheck } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-grid-dark-overlay mx-auto w-full max-w-[1440px] border-2 border-t-0 border-ink bg-lime px-6 py-12 sm:px-10 sm:py-14 lg:px-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Heading Block */}
        <div className="lg:col-span-4">
          <div className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] shadow-[3px_3px_0_#111111]">
            <Award size={14} className="text-purple" />
            VERIFIED CREDENTIALS
          </div>
          <h2 className="mt-4 text-4xl font-bold uppercase leading-[0.94] tracking-[-0.045em] text-ink sm:text-5xl">
            CERTIFI-
            <br />
            CATIONS<span className="text-purple">.</span>
          </h2>
          <p className="mt-3 max-w-xs font-mono text-xs leading-relaxed text-ink/85">
            Industry-recognized certifications in Python Machine Learning and Applied AI from IBM.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
          {certificationsData.map((cert) => (
            <article
              key={cert.id}
              className="cert-card-anim brutal-card flex min-h-[170px] flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between border-b-2 border-ink/15 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-purple">
                  {cert.number}
                </span>
                <span className="inline-flex items-center gap-1 border-2 border-ink bg-pink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
                  <BadgeCheck size={13} />
                  {cert.issuer}
                </span>
              </div>

              <div className="my-4">
                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-ink">
                  {cert.title}
                </h3>
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink/70">
                <span>{cert.category}</span>
                <span>ISSUED BY {cert.issuer}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
