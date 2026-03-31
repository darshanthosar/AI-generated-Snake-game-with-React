import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "SynthAI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-pink)"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "DataFlow",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-cyan)"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "NeuralBeats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "var(--color-neon-green)"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.log("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md bg-zinc-950 p-6 border-2 border-glitch-magenta shadow-[4px_4px_0px_#00ffff] flex flex-col gap-6 relative">
      <div className="absolute top-0 right-0 w-2 h-full bg-glitch-cyan/10" />
      
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-6">
        <div 
          className="w-20 h-20 flex items-center justify-center border-2 border-glitch-cyan relative overflow-hidden"
          style={{ backgroundColor: isPlaying ? '#00ffff20' : 'transparent' }}
        >
          <Music className={`w-10 h-10 ${isPlaying ? 'animate-bounce text-glitch-cyan' : 'text-zinc-700'}`} />
          {isPlaying && <div className="absolute inset-0 bg-glitch-magenta/10 animate-pulse" />}
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-2xl font-pixel text-glitch-magenta glitch-text truncate uppercase">{currentTrack.title}</h3>
          <p className="text-glitch-cyan text-lg font-pixel uppercase opacity-70 tracking-widest">SOURCE: {currentTrack.artist}</p>
        </div>
      </div>

      <div className="w-full h-4 bg-zinc-900 border border-zinc-800 relative">
        <div 
          className="h-full bg-glitch-cyan shadow-[0_0_10px_#00ffff]"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="w-[1px] h-full bg-black/40" />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-10">
        <button 
          onClick={prevTrack}
          className="text-glitch-cyan hover:text-glitch-magenta transition-colors p-2"
        >
          <SkipBack className="w-8 h-8" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 bg-glitch-cyan text-black flex items-center justify-center hover:bg-glitch-magenta hover:text-white transition-all shadow-[4px_4px_0px_#ff00ff] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
        </button>

        <button 
          onClick={nextTrack}
          className="text-glitch-cyan hover:text-glitch-magenta transition-colors p-2"
        >
          <SkipForward className="w-8 h-8" />
        </button>
      </div>

      <div className="mt-2 border-t border-zinc-800 pt-4">
        <p className="text-xs font-pixel text-zinc-600 uppercase tracking-[0.3em] text-center">
          SIGNAL_STRENGTH: <span className="text-glitch-cyan">OPTIMAL</span>
        </p>
      </div>
    </div>
  );
}
