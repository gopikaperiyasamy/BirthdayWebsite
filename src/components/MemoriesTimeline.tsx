import { Card, CardContent } from './ui/card';
import { Calendar, Star, Trophy, Sparkles } from 'lucide-react';

export const MemoriesTimeline = () => {
  const memories = [
    {
      year: '2023',
      icon: Star,
      title: 'Our First Meet at Isha',
      description: 'With little bit of nervous to speak with u Anna.This is how our journey starts Best memories ever!',
      color: 'text-primary',
    },
    {
      year: '2023',
      icon: Sparkles,
      title: 'Second Meet at Mall',
      description: 'I felt so happy after spending on the whole day with u anna and miss u for the first time!',
      color: 'text-secondary',
    },
    {
      year: '2024',
      icon: Star,
      title: 'Suprise Meet for my Birthday',
      description: "It was a memorable day ever for me Anna and I didn't expect that u would come",
      color: 'text-accent',
    },
    {
      year: '2025-2026',
      icon: Calendar,
      title: 'Waiting for a Special Day to Meet u Again in India',
      description: 'With full of Love and Pasam !',
      color: 'text-primary',
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-secondary" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-gold">Memorable Moments</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A journey through our cherished memories
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

          <div className="space-y-12">
            {memories.map((memory, index) => (
              <div 
                key={memory.year}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-card border-4 border-primary transform -translate-x-1/2 z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-16 md:pl-0`}>
                  <Card className="hover-lift shadow-celebration border-2 border-primary/20">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`${memory.color} flex-shrink-0`}>
                          <memory.icon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-muted-foreground mb-1">
                            {memory.year}
                          </div>
                          <h3 className="text-xl font-bold mb-2">{memory.title}</h3>
                          <p className="text-muted-foreground">{memory.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
