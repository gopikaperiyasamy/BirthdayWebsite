import { useState, useRef, useEffect } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { PhotoGallery } from '@/components/PhotoGallery';
import { MemoriesTimeline } from '@/components/MemoriesTimeline';
import { WishesCarousel } from '@/components/WishesCarousel';
import { SurpriseMessage } from '@/components/SurpriseMessage';
import { Footer } from '@/components/Footer';

const Index = () => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // You can add a birthday song URL here
     audioRef.current = new Audio('/music/audio.mp3');
     audioRef.current.loop = true;
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection isMusicPlaying={isMusicPlaying} onToggleMusic={toggleMusic} />
      <AboutSection />
      <PhotoGallery />
      <MemoriesTimeline />
      <WishesCarousel />
      <SurpriseMessage />
      <Footer />
    </div>
  );
};

export default Index;
