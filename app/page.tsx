import React from 'react';
import { Gamepad2, Trophy, ExternalLink, Mail, Shield, Sword, Sparkles, Video } from 'lucide-react';

export default function Portfolio() {
  const stats = [
    { label: 'Subscribers', value: '300+', icon: Video, color: 'text-red-500' },
    { label: 'Focus', value: 'Minecraft 1.9+ PvP', icon: Sword, color: 'text-amber-400' },
    { label: 'Specialty', value: 'SMP & Live Events', icon: Gamepad2, color: 'text-indigo-400' },
  ];

  const projects = [
    {
      title: 'Lava Rise Event',
      category: 'YouTube Event & Tournament',
      description: 'Hosted an intense community Lava Rise event featuring custom server setups and live stream prize distribution.',
      tags: ['Minecraft Java', 'Live Stream', 'Community Event'],
      link: '#'
    },
    {
      title: 'DENSITY & Public SMP',
      category: 'Minecraft SMP Series',
      description: 'Survival Multiplayer content featuring technical gear progression, Netherite PvP battles, and custom resource pack builds.',
      tags: ['SMP', 'PvP Montage', '1.9+ Combat'],
      link: '#'
    },
    {
      title: 'Combat Mastery Series',
      category: 'Video Content',
      description: 'Dedicated YouTube series mastering modern 1.9+ combat mechanics—including End Crystal, Shield, and Axe tactics.',
      tags: ['Crystal PvP', 'Gaming', 'Tutorials'],
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-indigo-600/10 via-purple-600/5 to-transparent blur-3xl pointer-events-none" />

      {/* Main Container */}
      <main className="relative max-w-4xl mx-auto px-6 py-16 space-y-20">
        
        {/* Hero Section */}
        <section className="space-y-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 border-b border-slate-800/80 pb-12">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Content Creator & Gamer
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
              DEADLY GAMER
            </h1>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              Minecraft Java Creator specializing in 1.9+ PvP mechanics, technical SMP survival, high-stakes events, and streaming.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2 justify-center sm:justify-start">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-medium transition-all shadow-lg shadow-red-600/20"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                YouTube Channel
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium transition-all"
              >
                <Mail className="w-5 h-5" /> Get in Touch
              </a>
            </div>
          </div>

          {/* Profile Badge */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-red-500 opacity-30 group-hover:opacity-60 blur transition duration-500" />
            <div className="relative w-40 h-40 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-4 text-center">
              <Shield className="w-16 h-16 text-indigo-400 mb-2 stroke-[1.5]" />
              <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Java Edition</span>
            </div>
          </div>
        </section>

        {/* Highlight Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-slate-800/80 ${stat.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Projects Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Trophy className="w-6 h-6 text-indigo-400" /> Featured Content & Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {projects.map((item, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-indigo-500/40 hover:bg-slate-900/80 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">{item.category}</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-1 text-xs rounded-md bg-slate-800/60 text-slate-300 border border-slate-700/50">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={item.link}
                    className="self-start sm:self-center p-3 rounded-xl bg-slate-800 group-hover:bg-indigo-600 text-slate-300 group-hover:text-white transition-all"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Footer */}
        <section id="contact" className="p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-500/20 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Let's Collaborate</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Open for SMP collaborations, YouTube PvP events, and community partnerships.
          </p>
          <div className="pt-2">
            <a
              href="mailto:your-email@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all shadow-lg shadow-indigo-600/25"
            >
              <Mail className="w-4 h-4" /> Send Message
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
