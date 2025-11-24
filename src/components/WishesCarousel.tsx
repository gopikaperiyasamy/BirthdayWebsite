import { Card, CardContent } from './ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { MessageCircle, Quote } from 'lucide-react';

export const WishesCarousel = () => {
  const wishes = [
    
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <MessageCircle className="w-12 h-12 mx-auto mb-4 text-accent animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-celebration">Wishes From  your Thangachi</span>
          </h2>
          <p className="text-lg text-muted-foreground">
     <h2><p><b>eppadi iruku namba paatu na</b> </p> </h2> 
     <h2><p><b>Mass ah</b> </p> </h2> 
    <h2><p><b>😹😹🔥🔥🔥💥💥</b> </p> </h2> 
          </p>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {wishes.map((wish, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="hover-lift shadow-celebration border-2 border-secondary/20 h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <Quote className="w-8 h-8 text-secondary/40 mb-4" />
                    <p className="text-lg text-muted-foreground mb-6 flex-1 italic">
                      "{wish.message}"
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <span className="text-4xl">{wish.emoji}</span>
                      <div>
                        <p className="font-semibold text-foreground">{wish.name}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};
