/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback blocked or failed', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-[400px] bg-[#111] p-6 rounded-2xl border border-white/5 shadow-2xl backdrop-blur-md">
      <audio 
        ref={audioRef} 
        src={currentTrack.url}
        onLoadedData={() => {
            if (isPlaying) audioRef.current?.play();
        }}
        crossOrigin="anonymous"
      />
      
      <div className="flex items-center gap-4 mb-6">
        <motion.div 
            key={currentTrack.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="flex-1 overflow-hidden">
          <motion.div
            key={currentTrack.id}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h3 className="text-white font-bold truncate">{currentTrack.title}</h3>
            <p className="text-white/40 text-sm truncate">{currentTrack.artist}</p>
          </motion.div>
        </div>
        <div className="flex gap-2">
            <Volume2 className="text-white/20 w-4 h-4" />
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden relative group cursor-pointer">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-white/30 font-mono">
          <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
          <span>{formatTime(audioRef.current?.duration || 0)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={prevTrack}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipBack className="w-5 h-5 fill-current" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 fill-current" />
          ) : (
            <Play className="w-6 h-6 translate-x-0.5 fill-current" />
          )}
        </button>

        <button 
          onClick={nextTrack}
          className="text-white/40 hover:text-white transition-colors"
        >
          <SkipForward className="w-5 h-5 fill-current" />
        </button>
      </div>
      
      <div className="mt-6 flex justify-center">
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-0.5 bg-cyan-500"
              animate={{
                height: isPlaying ? [4, 12, 6, 16, 8, 12, 4] : 4
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
