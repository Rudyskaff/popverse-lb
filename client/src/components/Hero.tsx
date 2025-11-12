import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import heroImage from '@assets/generated_images/Hero_banner_collectibles_display_a68ced2b.png';

export default function Hero() {
  const scrollToBestSellers = () => {
    const element = document.getElementById('best-sellers');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6" data-testid="text-hero-title">
          Collect What You Love.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8" data-testid="text-hero-subtitle">
          Authentic Funko Pops — secured pre-orders • delivery ≈ 20 days • pay in full or down payment option
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToBestSellers}
            className="group"
            data-testid="button-browse-sellers"
          >
            Browse Best Sellers
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-background/20 backdrop-blur-sm border-primary/30"
            onClick={() => console.log('Navigate to How It Works')}
            data-testid="button-how-it-works"
          >
            How It Works
          </Button>
        </div>
      </div>
    </section>
  );
}
