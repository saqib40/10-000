import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const INITIAL_CONFESSIONS = [
  {
    id: 1,
    author: "CSE 8th Sem Martyr",
    college: "VTU",
    text: "My group project was supposed to be a 'Distributed Blockchain Healthcare Vault'. It was literally a Google Sheet connected to a Python script that simulated blockchain hashes with Math.random(). External examiner gave us 50/50.",
    upvotes: 142
  },
  {
    id: 2,
    author: "Electronics Survivor",
    college: "Anna University",
    text: "During the hardware demo, the buzzer started smoking. I told the HOD it was 'thermal acoustic telemetry feedback'. He nodded and said very innovative.",
    upvotes: 219
  },
  {
    id: 3,
    author: "AI/ML Enthusiast",
    college: "Mumbai University",
    text: "Our Machine Learning algorithm for crop disease detection was literally: if (image.contains('green')) return 'Healthy'; else return 'Fungal Leaf Spot'. Passed with distinction.",
    upvotes: 388
  }
];

export const ConfessionWall = () => {
  const [confessions, setConfessions] = useState(INITIAL_CONFESSIONS);
  const [newAuthor, setNewAuthor] = useState('');
  const [newCollege, setNewCollege] = useState('');
  const [newText, setNewText] = useState('');
  const [upvotedIds, setUpvotedIds] = useState(new Set());

  const handleUpvote = (id) => {
    if (upvotedIds.has(id)) return;
    setConfessions(confessions.map(c => c.id === id ? { ...c, upvotes: c.upvotes + 1 } : c));
    setUpvotedIds(new Set([...upvotedIds, id]));
  };

  const handleAddConfession = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newEntry = {
      id: Date.now(),
      author: newAuthor.trim() || 'Anonymous Engineer',
      college: newCollege.trim() || 'Tier-3 Engineering Institute',
      text: newText.trim(),
      upvotes: 1
    };

    setConfessions([newEntry, ...confessions]);
    setNewText('');
    setNewAuthor('');
    setNewCollege('');

    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.8 }
    });
  };

  return (
    <section className="py-20 relative bg-dark-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>COMMUNITY CONFESSION BOOTH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            The Anonymous Final-Year <span className="text-gradient">Confession Wall</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Read how your seniors scammed their way into MNCs with fake demos, or post your own final-semester emergency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Confession Cards Feed */}
          <div className="lg:col-span-7 space-y-4">
            {confessions.map((c) => (
              <div key={c.id} className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
                <p className="text-sm text-slate-200 leading-relaxed font-normal">
                  "{c.text}"
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400 font-mono">
                  <div>
                    <strong className="text-slate-300 font-bold">{c.author}</strong> • {c.college}
                  </div>
                  <button
                    onClick={() => handleUpvote(c.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-colors ${
                      upvotedIds.has(c.id)
                        ? 'bg-brand-neon/20 text-brand-neon font-bold'
                        : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{c.upvotes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Post A Confession Form */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <Sparkles className="w-4 h-4 text-brand-neon" />
              <span>Post Your Anonymous Confession</span>
            </div>

            <form onSubmit={handleAddConfession} className="space-y-3">
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Your Pseudonym / Tag:</label>
                <input
                  type="text"
                  placeholder="e.g. Backend Martyr, Batch of '24"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-neon"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">College / University Name:</label>
                <input
                  type="text"
                  placeholder="e.g. SRM / AKTU / VTU"
                  value={newCollege}
                  onChange={(e) => setNewCollege(e.target.value)}
                  className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-neon"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Your Confession / Crisis:</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Tell us what crime against computer science your project committed..."
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  className="w-full bg-dark-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-brand-neon resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to the Wall (100% Anonymous)</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
