import ProductCard, { type ProductCardProps } from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ProductShowcaseProps {
  id?: string;
  title: string;
  products: ProductCardProps[];
}

export default function ProductShowcase({ id, title, products }: ProductShowcaseProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  
  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById(`showcase-${id || title}`);
    if (container) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  return (
    <section id={id} className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-heading font-bold" data-testid="text-section-title">
            {title}
          </h2>
          <div className="hidden md:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              data-testid="button-scroll-left"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              data-testid="button-scroll-right"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          id={`showcase-${id || title}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:overflow-x-auto md:flex md:flex-nowrap md:gap-6 pb-4"
        >
          {products.map((product) => (
            <div key={product.id} className="md:min-w-[280px] md:max-w-[280px]">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
