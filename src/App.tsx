import { useState, useRef, useEffect, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingHearts from './components/FloatingHearts';
import MemoryLane from './components/MemoryLane';
import LoveLetter from './components/LoveLetter';
import Footer from './components/Footer';

function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasInteracted = useRef(false);

  const startMusic = useCallback(() => {
    if (audioRef.current && !hasInteracted.current) {
      hasInteracted.current = true;
      audioRef.current.volume = 0.4;
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(() => {
        // Autoplay blocked, user can use toggle
      });
    }
  }, []);

  useEffect(() => {
    // Try autoplay on first user interaction
    const events = ['click', 'touchstart', 'scroll', 'keydown'];
    events.forEach(event => {
      document.addEventListener(event, startMusic, { once: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, startMusic);
      });
    };
  }, [startMusic]);

  const handleMusicToggle = () => {
    if (!audioRef.current) return;

    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current.volume = 0.4;
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(() => { });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/background.mp3"
        loop
        preload="auto"
      />
      <FloatingHearts />
      <Navbar onMusicToggle={handleMusicToggle} isMusicPlaying={isMusicPlaying} />
      <Hero />
      <MemoryLane />
      <LoveLetter />
      <Footer />
    </>
  );
}

export default App;
