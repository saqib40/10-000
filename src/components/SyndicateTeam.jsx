import React from 'react';
import { SYNDICATE_MEMBERS } from '../data/mockData';
import { Users, Award, Zap, Terminal, Shield, GraduationCap } from 'lucide-react';

export const SyndicateTeam = () => {
  return (
    <section id="syndicate" className="py-20 relative bg-dark-900/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/30 text-brand-purple text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>THE EX-ENGINEERING ALUMNI SYNDICATE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Meet The Battle-Hardened <span className="text-gradient">Survivors</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            We already graduated, endured the toxic review panels, conquered the 75% attendance traps, and mastered the dark arts of software engineering so you don't have to suffer.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SYNDICATE_MEMBERS.map((member, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-6 border border-white/10 flex flex-col justify-between glass-panel-hover group"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-brand-neon/10 text-brand-neon border border-brand-neon/20 font-semibold">
                    {member.gradYear}
                  </span>
                  <Award className="w-4 h-4 text-brand-cyan opacity-80 group-hover:scale-110 transition-transform" />
                </div>

                {/* Avatar / Icon visual */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-neon/20 via-brand-cyan/20 to-brand-purple/20 border border-white/10 flex items-center justify-center text-3xl mb-4 shadow-inner">
                  {idx === 0 ? '🧙‍♂️' : idx === 1 ? '🧠' : idx === 2 ? '🎭' : '⚡'}
                </div>

                <h3 className="text-lg font-black text-white group-hover:text-brand-neon transition-colors">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-brand-cyan mb-3">
                  {member.role}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {member.bio}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800">
                <div className="text-[11px] font-mono text-slate-400">
                  <span className="text-brand-neon font-bold">⚡ SUPERPOWER:</span> {member.superpower}
                </div>
                <blockquote className="text-[11px] italic text-slate-300 bg-dark-950/70 p-2.5 rounded-xl border border-white/5">
                  "{member.quote}"
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Pledge */}
        <div className="mt-14 max-w-4xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-dark-950 via-slate-900 to-dark-950 border border-white/10 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <Shield className="w-8 h-8 text-brand-neon shrink-0" />
            <div>
              <div className="font-bold text-white text-sm sm:text-base">The Syndicate Code of Silence</div>
              <div className="text-xs text-slate-400">Zero record of your college name, zero leaks, end-to-end encrypted project delivery.</div>
            </div>
          </div>
          <div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30 whitespace-nowrap">
            100% DISCREET & ANONYMOUS
          </div>
        </div>

      </div>
    </section>
  );
};
