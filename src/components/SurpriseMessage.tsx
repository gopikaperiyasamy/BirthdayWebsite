import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Gift, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SurpriseMessage = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = () => {
    setIsRevealed(true);
    
    // Trigger celebration confetti
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#4A90E2', '#9B6DD6', '#F7C948'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#4A90E2', '#9B6DD6', '#F7C948'],
      });
    }, 250);
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <Gift className="w-12 h-12 mx-auto mb-4 text-accent animate-glow" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-gold">Special Surprise</span>
          </h2>
        </div>

        {!isRevealed ? (
          <div className="text-center animate-fade-in">
            <Button
              size="lg"
              onClick={handleReveal}
              className="bg-gradient-gold text-accent-foreground hover:opacity-90 shadow-celebration text-xl px-12 py-8 h-auto animate-pulse"
            >
              <Gift className="mr-3 h-8 w-8" />
              Click for a Surprise! 🎁
            </Button>
          </div>
        ) : (
          <Card className="animate-scale-in shadow-celebration border-4 border-accent/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-gold opacity-10"></div>
            <CardContent className="p-8 md:p-12 relative z-10">
              <div className="flex items-start gap-4 mb-6">
                <Sparkles className="w-10 h-10 text-accent flex-shrink-0 animate-glow" />
                <div>
                  <h3 className="text-3xl font-bold mb-4 text-gradient-gold">
                    My Heartfelt Message to You
                  </h3>
                  <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                    <p>
                      Anna,
                    </p>
                    <p>
                      On this special day, I want you to know how much you mean to me. 
                    </p>
                    <p>
                      Your are my special unexpected gift in my life. I'm so grateful to have 
                      you in my life.
                    </p>
                    <p>
                      Sila time kova paaduven loosu madhiri panuven na, ana enaku unga mela neraiya pasam iruku.....Miss u na...I can't imagine a world without u na ,andha alavuku pudikum enaku ungala.....Eppavum sandhasoma irunga enaku apo dhan sandhosam na...indha kanichiii nala oru nalla vishiyam🤣🤣
                    </p>
                    <p className="font-semibold text-foreground text-xl mt-6">
                      With all my love, unga pasakara thangachii❤️
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};
