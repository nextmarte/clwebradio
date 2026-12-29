'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { BASE } from '@/lib/posts';

interface RadioContextValue {
  playing: boolean;
  playLabel: string;
  volume: number;
  track: string;
  logoVariant: 'A' | 'B';
  logoSrc: string;
  togglePlay: () => Promise<void>;
  setVolume: (v: number) => void;
  setLogoVariant: (v: 'A' | 'B') => void;
}

const RadioContext = createContext<RadioContextValue | null>(null);

export function RadioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [playLabel, setPlayLabel] = useState('Ouvir Ao Vivo');
  const [volume, setVolume] = useState(0.85);
  const [track, setTrack] = useState('Web Rádio Censura Livre — Transmissão 24h');
  const [logoVariant, setLogoVariant] = useState<'A' | 'B'>('A');

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    let mounted = true;
    async function loadNowPlaying() {
      try {
        const res = await fetch('https://cast.hoost.com.br/api/nowplaying/clwebrad');
        const data = await res.json();
        const song =
          data?.now_playing?.song?.text ||
          data?.song?.text ||
          data?.current_track?.title;
        if (mounted && song) setTrack(song);
      } catch {
        // Keep current track fallback
      }
    }
    loadNowPlaying();
    const id = setInterval(loadNowPlaying, 25000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!playing) {
      try {
        await audio.play();
        setPlaying(true);
        setPlayLabel('Pausar');
      } catch {
        setPlayLabel('Tentar de novo');
      }
    } else {
      audio.pause();
      setPlaying(false);
      setPlayLabel('Ouvir Ao Vivo');
    }
  }

  const logoSrc =
    logoVariant === 'A'
      ? `${BASE}/assets/brand/v5-mark.svg`
      : `${BASE}/assets/brand/v5-mark-signal.svg`;

  return (
    <RadioContext.Provider
      value={{
        playing,
        playLabel,
        volume,
        track,
        logoVariant,
        logoSrc,
        togglePlay,
        setVolume,
        setLogoVariant,
      }}
    >
      <audio
        ref={audioRef}
        preload="none"
        src="https://cast.hoost.com.br:20064/stream"
      />
      {children}
    </RadioContext.Provider>
  );
}

export function useRadio() {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error('useRadio must be used inside RadioProvider');
  return ctx;
}
