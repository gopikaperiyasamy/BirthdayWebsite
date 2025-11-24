import { Card } from './ui/card';
import { Camera } from 'lucide-react';

export const PhotoGallery = () => {
  const photos = [
    { id: 1, src: '/photos/f.jpeg', label: 'Idhu Isha la' },
    { id: 2, src: '/photos/mall.jpeg', label: 'Nanu siva vum vandha apo Anna nybago iruka' },
    { id: 3, src: '/photos/p1.jpeg', label: 'Our Favourite Photo' },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <Camera className="w-12 h-12 mx-auto mb-4 text-primary animate-glow" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-celebration">Memory Scrapbook</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Beautiful moments we've shared together
          </p>
        </div>

        {/* Layout: Row1 = image 1 & 3, Row2 = big image 2 */}
        <div className="grid grid-cols-2 gap-8 place-items-center">

          {/* Image 1 - unchanged */}
          <div className="flex flex-col items-center">
            <Card
              className="group hover-lift cursor-pointer overflow-hidden
                         w-64 h-64 md:w-72 md:h-72
                         shadow-celebration border-2 border-primary/10 
                         hover:border-primary/30 transition-all"
            >
              <img
                src={photos[0].src}
                alt={photos[0].label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </Card>
            <p className="text-center mt-4 text-base font-semibold text-primary">
              {photos[0].label}
            </p>
          </div>

          {/* Image 3 - unchanged ( placed in row1 right side ) */}
          <div className="flex flex-col items-center">
            <Card
              className="group hover-lift cursor-pointer overflow-hidden
                         w-64 h-64 md:w-72 md:h-72
                         shadow-celebration border-2 border-primary/10 
                         hover:border-primary/30 transition-all"
            >
              <img
                src={photos[2].src}
                alt={photos[2].label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </Card>
            <p className="text-center mt-4 text-base font-semibold text-primary">
              {photos[2].label}
            </p>
          </div>

          {/* Image 2 - FULL WIDTH & BIGGER */}
          <div className="col-span-2 flex justify-center">
            <div className="flex flex-col items-center">
              <Card
                className="group hover-lift cursor-pointer overflow-hidden
                           w-full max-w-3xl h-96 md:h-[450px]
                           shadow-celebration border-2 border-primary/10 
                           hover:border-primary/30 transition-all"
              >
                <img
                  src={photos[1].src}
                  alt={photos[1].label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </Card>

              <p className="text-center mt-4 text-lg font-semibold text-primary">
                {photos[1].label}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
