import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';

export interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  collection: string;
  price: number;
  badge?: 'BEST SELLER' | 'RARE' | 'LOW STOCK' | 'NEW';
  onAddToCart?: () => void;
}

export default function ProductCard({
  image,
  title,
  collection,
  price,
  badge,
  onAddToCart,
}: ProductCardProps) {
  const getBadgeVariant = () => {
    switch (badge) {
      case 'BEST SELLER':
        return 'default';
      case 'NEW':
        return 'default';
      case 'RARE':
        return 'secondary';
      case 'LOW STOCK':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg">
      <div className="aspect-square relative overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-product-${title.toLowerCase().replace(/\s/g, '-')}`}
        />
        {badge && (
          <Badge
            variant={getBadgeVariant()}
            className="absolute top-2 right-2"
            data-testid="badge-product-status"
          >
            {badge}
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide" data-testid="text-collection">
            {collection}
          </p>
          <h3 className="font-heading font-semibold mt-1" data-testid="text-title">
            {title}
          </h3>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xl font-heading font-bold text-primary" data-testid="text-price">
            ${price.toFixed(2)}
          </span>
          <Button
            size="sm"
            onClick={() => {
              console.log('Add to cart:', title);
              onAddToCart?.();
            }}
            data-testid="button-add-to-cart"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add to List
          </Button>
        </div>
      </div>
    </Card>
  );
}
