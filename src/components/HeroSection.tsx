import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Button } from './ui/button';
import { Music, Volume2, VolumeX } from 'lucide-react';
import heroImage from '@/assets/hero-birthday.jpg';
import balloonDecor from '@/assets/balloon-decoration.png';

interface HeroSectionProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const HeroSection = ({ isMusicPlaying, onToggleMusic }: HeroSectionProps) => {
  useEffect(() => {
    // Trigger confetti on mount
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4A90E2', '#9B6DD6', '#F7C948'],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#4A90E2', '#9B6DD6', '#F7C948'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      {/* Floating Balloons */}
      <img 
        src={balloonDecor} 
        alt="Decorative balloons" 
        className="absolute top-10 left-10 w-32 md:w-48 animate-float opacity-80"
      />
      <img 
        src={balloonDecor} 
        alt="Decorative balloons" 
        className="absolute top-20 right-10 w-40 md:w-56 animate-float-delayed opacity-70"
      />

      {/* Music Toggle */}
      <Button
        variant="secondary"
        size="icon"
        onClick={onToggleMusic}
        className="absolute top-6 right-6 z-10 rounded-full shadow-celebration hover:scale-110 transition-transform"
      >
        {isMusicPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </Button>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in">
          <span className="text-gradient-celebration">Happy Birthday,</span>
          <br />
          <span className="text-gradient-gold">Anna!</span>
          <span>🥰💝🫂</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in font-inter">
          Wishing you joy, success, and endless happiness ✨
          Appadiyae Marakama mela iruka audio click panirunga Anna
        </p>
        <div className="flex gap-4 justify-center animate-fade-in">
          <Button 
            size="lg" 
            className="bg-gradient-celebration text-primary-foreground hover:opacity-90 shadow-celebration text-lg px-8"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Celebrate With Me 🎉
          </Button>
        </div>
      </div>

      {/* Sparkle Effects */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};
