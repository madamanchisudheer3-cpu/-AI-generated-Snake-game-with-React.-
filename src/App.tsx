/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Background Decorative Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[20%] right-[30%] w-[20%] h-[20%] bg-blue-900/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 relative z-10">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Zap className="w-8 h-8 text-cyan-400 fill-cyan-400/20 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-cyan-400 rounded-full filter blur-md"
              />
            </div>
            <div>
                <h1 className="text-xl font-bold tracking-tighter uppercase italic">Neon Pulse</h1>
                <p className="text-[10px] text-cyan-500/50 uppercase tracking-[0.3em]">Snake & Synth v1.0</p>
            </div>
          </div>
          
          <nav className="flex gap-8">
            <button className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                <Music className="w-4 h-4 text-white/40 group-hover:text-cyan-400" />
              </div>
              <span className="text-xs uppercase tracking-widest text-white/40 group-hover:text-white font-mono">Audio</span>
            </button>
            <button className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                <Gamepad2 className="w-4 h-4 text-white/40 group-hover:text-cyan-400" />
              </div>
              <span className="text-xs uppercase tracking-widest text-white/40 group-hover:text-white font-mono">Game</span>
            </button>
          </nav>
        </header>

        <main className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          {/* Game Partition */}
          <section className="flex flex-col items-center justify-center min-h-[500px]">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="p-1 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-blue-500/20"
             >
                <div className="bg-[#0a0a0a] rounded-2xl p-8 border border-white/5">
                  <SnakeGame />
                </div>
             </motion.div>
             <div className="mt-8 text-center max-w-sm">
                <div className="flex justify-center gap-4 mb-4">
                  <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-white/40 font-mono">ARROWS TO MOVE</div>
                  <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-white/40 font-mono">SPACE TO PAUSE</div>
                </div>
                <p className="text-sm text-white/30 font-light leading-relaxed">
                  Navigate the neural pathways. Absorb data packets to increase processing power. Avoid structural breaches.
                </p>
             </div>
          </section>

          {/* Sidebar / Media */}
          <aside className="space-y-8 flex flex-col items-center lg:items-end sticky top-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <MusicPlayer />
            </motion.div>

            {/* Stats / Extras Card */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.3 }}
               className="w-full max-w-[400px] bg-white/5 rounded-2xl p-6 border border-white/5 backdrop-blur-md"
            >
              <h4 className="text-[10px] uppercase tracking-widest text-cyan-500 mb-4 font-bold font-mono">System Status</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/40 font-mono">Neural Load</span>
                  <span className="text-white">Active</span>
                </div>
                <div className="h-1 bg-white/5 overflow-hidden rounded-full">
                  <motion.div 
                    animate={{ width: ['20%', '80%', '40%', '90%', '60%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full bg-cyan-500/50"
                  />
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/40 font-mono">Audio Stream</span>
                  <span className="text-white">Encrypted</span>
                </div>
              </div>
            </motion.div>
          </aside>
        </main>
      </div>

      {/* CRT Scanline Effect Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[size:100%_4px,3px_100%] z-50 opacity-20" />
    </div>
  );
}
