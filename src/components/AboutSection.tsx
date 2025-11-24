
//😍😍😍🥰🥰❤️‍🔥❤️‍🔥💖💖💖💓💓💞💞💕💕💝💝🫂
import { Card, CardContent } from './ui/card';
import { Heart } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <Heart className="w-12 h-12 mx-auto mb-4 text-secondary animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About My <span className="text-gradient-celebration">Anna</span>
          </h2>
        </div>

        <Card className="hover-lift shadow-celebration border-2 border-primary/20">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">

              {/* Profile Image */}
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-celebration flex items-center justify-center shadow-celebration flex-shrink-0">
                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-card overflow-hidden flex items-center justify-center">
                  <img
                    src="/photos/anna.jpeg"   // ← your image path
                    alt="Profile Photo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold mb-4 text-gradient-gold">
                  Anna!
                </h3>
                <h1 >🥰❤️‍🔥</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Thank you for being my constant supporter.
                  Enaku enga Anna romba pudikum. Enaku therila enaku oru kuda porandha anna irundha kuda ivlo pasama irupangalanu Ana Nenga irukinga adha enaku Anna kuda porandha anna illanu nenaikeran... Love u so much Anna and Miss u alot Anna!
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  Kela parunga Anna🎈
                </p>
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
