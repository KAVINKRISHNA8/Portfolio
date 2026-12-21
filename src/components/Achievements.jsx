import React from 'react';
import { Award, ShieldCheck, Cpu, Smartphone, Trophy, CheckCircle2, Database, FileText, Download, Sparkles, Code2, Globe, ExternalLink } from 'lucide-react';
import { certifications } from '../data/portfolioData';

const iconByCategory = {
  Database: Database,
  Security: ShieldCheck,
  'Data Science': Cpu,
  'Mobile Systems': Smartphone,
  Hackathon: Trophy,
  AI: Sparkles,
  Programming: Code2,
  'Web Development': Globe,
};

export default function Achievements() {
  return (
    <section id="certifications" className="py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1f1c19] tracking-tight">
            Certifications & <span className="bg-gradient-to-r from-[#1f1c19] via-[#5c544d] to-[#8c7b6c] bg-clip-text text-transparent">Workshops</span>
          </h2>
          <p className="text-[#6b6158] text-base">
            Verified technical modules, hackathon milestones, and specialized engineering training.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((item, idx) => {
            const IconComp = iconByCategory[item.category] || Award;
            return (
              <div
                key={idx}
                className="glass-card p-6 sm:p-7 rounded-2xl border border-[#e8dfd5] flex flex-col justify-between hover:border-[#c5b19e] transition-all group bg-[#ffffff]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-[#f5f0e8] border border-[#ded3c6] text-[#1f1c19] group-hover:border-[#c5b19e] group-hover:bg-[#ede5dc] transition-colors shrink-0 shadow-sm">
                        <IconComp size={22} />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#8c7b6c] font-semibold block">
                          {item.issuer} {item.location ? `• ${item.location}` : ''}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold font-heading text-[#1f1c19]">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#f5f0e8] border border-[#e8dfd5] text-[#6b6158] shrink-0">
                      {item.year}
                    </span>
                  </div>

                  <p className="text-[#5c544d] text-xs sm:text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {item.credentialId && (
                    <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#fbf9f5] border border-[#e8dfd5] text-[11px] font-mono text-[#6b6158]">
                      <span className="text-[#8c7b6c]">ID:</span>
                      <span className="text-[#1f1c19] font-semibold">{item.credentialId}</span>
                    </div>
                  )}

                  {item.pdfUrl && (
                    <div className="mb-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1f1c19] hover:bg-[#38332e] text-[#fbf9f5] text-xs font-semibold transition-colors shadow-sm"
                      >
                        <FileText size={14} />
                        <span>View PDF</span>
                      </a>
                      <a
                        href={item.pdfUrl}
                        download={item.downloadName || true}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f5f0e8] hover:bg-[#eae2d7] text-[#1f1c19] border border-[#ded3c6] hover:border-[#c5b19e] text-xs font-semibold transition-colors"
                      >
                        <Download size={14} />
                        <span>Download</span>
                      </a>
                      {item.verifyUrl && (
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#fbf9f5] hover:bg-[#f5f0e8] text-[#5c544d] hover:text-[#1f1c19] border border-[#e8dfd5] hover:border-[#c5b19e] text-xs font-medium transition-colors"
                        >
                          <ExternalLink size={13} />
                          <span>Verify</span>
                        </a>
                      )}
                    </div>
                  )}

                  {item.pdfLinks && item.pdfLinks.length > 0 && (
                    <div className="mb-4 space-y-2">
                      {item.pdfLinks.map((mod, mIdx) => (
                        <div
                          key={mIdx}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#fbf9f5] border border-[#e8dfd5]"
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-[#1f1c19]">{mod.label}</span>
                            {mod.credentialId && (
                              <span className="ml-2 text-[10px] font-mono text-[#8c7b6c]">{mod.credentialId}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={mod.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1f1c19] hover:bg-[#38332e] text-[#fbf9f5] text-[11px] font-semibold transition-colors"
                            >
                              <FileText size={12} />
                              <span>View PDF</span>
                            </a>
                            <a
                              href={mod.pdfUrl}
                              download={mod.downloadName || true}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5f0e8] hover:bg-[#eae2d7] text-[#1f1c19] border border-[#ded3c6] hover:border-[#c5b19e] text-[11px] font-semibold transition-colors"
                            >
                              <Download size={12} />
                              <span>Download</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#e8dfd5] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700">
                    <CheckCircle2 size={14} />
                    <span>Completed & Verified</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#443a32] px-2 py-0.5 rounded bg-[#f5f0e8] border border-[#ded3c6]">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
