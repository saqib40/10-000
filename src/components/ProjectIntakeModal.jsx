import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';

export const ProjectIntakeModal = ({ isOpen, onClose, initialTopic = '' }) => {
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [stack, setStack] = useState('AI / Machine Learning');
  const [deadline, setDeadline] = useState('Within 2 Weeks');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) setTopic(initialTopic);
  }, [initialTopic]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `Hello FF01! 🎓 Requesting Final Year Project (Flat ₹10,000).
- Name: ${name || 'Senior'}
- College: ${college || 'N/A'}
- Topic: ${topic || 'Need recommendation'}
- Stack: ${stack}
- Deadline: ${deadline}`;

    const url = `https://wa.me/916005113384?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-[#ffffff] border border-[#dcdcd4] rounded-3xl p-6 sm:p-8 shadow-xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#ecece6] text-[#5a5a54] hover:text-[#121212] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#ecece6] text-[#121212] flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="font-serif-display text-2xl text-[#121212]">Request Dispatched</h3>
            <p className="text-xs text-[#5a5a54] max-w-sm mx-auto leading-relaxed">
              WhatsApp chat has opened with your project brief. We will confirm delivery timeline and IEEE formatting guidelines directly.
            </p>
            <div className="text-[11px] font-mono-code text-[#121212] font-semibold">
              Fixed rate: ₹10,000 flat
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-5 py-2 rounded-lg bg-[#ecece6] hover:bg-[#dcdcd4] text-xs font-medium text-[#121212] transition-all"
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="text-[11px] font-mono-code text-[#5a5a54] uppercase tracking-wider mb-1">
                Project Intake
              </div>
              <h3 className="font-serif-display text-2xl text-[#121212]">
                Commission Your Project
              </h3>
              <p className="text-xs text-[#5a5a54] mt-1">
                Flat ₹10,000. Full code, comprehensive README walkthrough, demo video, and pre-viva support.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono-code text-[#5a5a54] block mb-1">Your Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f5f5f1] border border-[#dcdcd4] rounded-xl px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono-code text-[#5a5a54] block mb-1">College:</label>
                  <input
                    type="text"
                    placeholder="e.g. SRM / AKTU"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="w-full bg-[#f5f5f1] border border-[#dcdcd4] rounded-xl px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono-code text-[#5a5a54] block mb-1">Project Topic (or leave blank):</label>
                <input
                  type="text"
                  placeholder="e.g. AI-Based Leaf Disease Detection"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#f5f5f1] border border-[#dcdcd4] rounded-xl px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono-code text-[#5a5a54] block mb-1">Domain:</label>
                  <select
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    className="w-full bg-[#f5f5f1] border border-[#dcdcd4] rounded-xl px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                  >
                    <option value="AI / Machine Learning">AI / Machine Learning</option>
                    <option value="Full-Stack Web SaaS">Full-Stack Web (React/Node)</option>
                    <option value="IoT & Hardware">IoT & Embedded Systems</option>
                    <option value="Blockchain & Web3">Blockchain / Smart Contracts</option>
                    <option value="You Pick Best Fit">You Pick Best Fit</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-mono-code text-[#5a5a54] block mb-1">Deadline:</label>
                  <select
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-[#f5f5f1] border border-[#dcdcd4] rounded-xl px-3 py-2 text-xs text-[#121212] focus:outline-none focus:border-[#121212]"
                  >
                    <option value="Emergency (48 - 72 Hours)">Emergency (48 - 72 Hours)</option>
                    <option value="Within 1 Week">Within 1 Week</option>
                    <option value="Within 2-3 Weeks">Within 2-3 Weeks</option>
                    <option value="1 Month+">1 Month+</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-[#f5f5f1] rounded-xl border border-[#dcdcd4] flex items-center justify-between text-xs font-mono-code">
                <span className="text-[#5a5a54]">Fixed FF01 Fee:</span>
                <span className="font-bold text-[#121212]">₹10,000 Flat</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#121212] text-white text-xs font-medium hover:bg-[#262626] transition-all flex items-center justify-center gap-2"
              >
                <span>Send to WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
