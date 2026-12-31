import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';

const KEY = 'moline-music-off';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio('/audio/frio-industrial.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = 'none';
    audioRef.current = audio;
    audio.addEventListener('play', () => setPlaying(true));
    audio.addEventListener('pause', () => setPlaying(false));

    // Los navegadores no permiten sonido sin interacción: arranca con el primer toque o clic.
    const start = () => {
      cleanup();
      if (localStorage.getItem(KEY) === '1') return;
      audio.play().catch(() => {});
    };
    const events = ['pointerdown', 'keydown', 'touchend'];
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, start));
    events.forEach((e) => window.addEventListener(e, start, { once: true }));
    return () => {
      cleanup();
      audio.pause();
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      localStorage.removeItem(KEY);
      audio.play().catch(() => {});
    } else {
      localStorage.setItem(KEY, '1');
      audio.pause();
    }
  };

  return (
    <button
      onPointerDown={(e) => e.stopPropagation()}
      onClick={toggle}
      aria-label={playing ? 'Silenciar música' : 'Escuchar música'}
      title={playing ? 'Silenciar música' : 'Escuchar música: Frío Industrial'}
      className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-slate-900/85 px-4 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur transition hover:scale-105"
    >
      {playing ? (
        <>
          <Music className="h-4 w-4 animate-pulse text-brand-copper" /> Música
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4" /> Música
        </>
      )}
    </button>
  );
}
