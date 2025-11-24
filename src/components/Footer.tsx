import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-gradient-celebration relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-6 h-6 text-primary-foreground animate-pulse" />
          <p className="text-2xl font-bold text-primary-foreground">
            Made with Love
          </p>
          <Heart className="w-6 h-6 text-primary-foreground animate-pulse" />
        </div>
        <p className="text-primary-foreground/90 text-lg">
          For the best Anna in the world 🎉
        </p>
        <p className="text-primary-foreground/70 text-sm mt-4">
          {new Date().getFullYear()} • A Birthday Celebration Website
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-foreground rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};
