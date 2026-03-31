import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Glitch Overlays */}
      <div className="noise" />
      <div className="scanline" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="z-10 flex flex-col items-center gap-12 w-full max-w-6xl"
      >
        <header className="text-center space-y-4">
          <h1 className="text-6xl md:text-8xl font-pixel font-black tracking-widest glitch-text text-glitch-cyan uppercase">
            SNAKE_BEATS.EXE
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[2px] w-12 bg-glitch-magenta" />
            <p className="text-glitch-magenta font-pixel text-xl tracking-[0.4em] uppercase animate-pulse">
              [STATUS: UNSTABLE]
            </p>
            <div className="h-[2px] w-12 bg-glitch-magenta" />
          </div>
        </header>

        <main className="flex flex-col lg:flex-row items-center justify-center gap-16 w-full">
          <div className="order-2 lg:order-1 transform hover:skew-x-1 transition-transform">
            <MusicPlayer />
          </div>
          
          <div className="order-1 lg:order-2 transform hover:-skew-y-1 transition-transform">
            <SnakeGame />
          </div>
        </main>

        <footer className="mt-12 flex flex-col items-center gap-4">
          <div className="text-zinc-700 font-pixel text-sm uppercase tracking-widest flex gap-8">
            <span>CORE_TEMP: 45°C</span>
            <span>UPLINK: ACTIVE</span>
            <span>MEM_USAGE: 88%</span>
          </div>
          <p className="text-zinc-800 font-pixel text-[10px] uppercase tracking-[1em]">
            TERMINAL_ACCESS_ONLY // NO_ESCAPE
          </p>
        </footer>
      </motion.div>

      {/* Screen Tearing Effect (Pseudo) */}
      <div className="fixed top-1/4 left-0 w-full h-[1px] bg-white/5 z-50 animate-[glitch_2s_infinite]" />
      <div className="fixed top-3/4 left-0 w-full h-[1px] bg-white/5 z-50 animate-[glitch_3s_infinite]" />
    </div>
  );
}
