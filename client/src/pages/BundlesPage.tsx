import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Ghost, Users, Flame } from 'lucide-react';

interface Bundle {
  title: string;
  items: string[];
  price: number;
  originalPrice: number;
  icon: React.ElementType;
  badge?: string;
}

export default function BundlesPage() {
  const bundles: Bundle[] = [
    {
      title: 'Premium Grails Collection',
      items: ['Naruto Glow Chase', 'Spider-Man Chrome', 'Darth Vader Metallic', 'Limited Edition #1'],
      price: 299.99,
      originalPrice: 350.00,
      icon: Sparkles,
      badge: 'LIMITED',
    },
    {
      title: 'Glow & Horror Specials',
      items: ['Michael Myers Glow', 'Pennywise Glow', 'Chucky', 'Jason Voorhees Glow'],
      price: 249.99,
      originalPrice: 280.00,
      icon: Ghost,
      badge: 'POPULAR',
    },
    {
      title: 'MCU Core Avengers',
      items: ['Iron Man Mark 85', 'Captain America', 'Thor', 'Hulk', 'Black Widow', 'Hawkeye'],
      price: 179.99,
      originalPrice: 210.00,
      icon: Users,
    },
    {
      title: 'Hogwarts Trio Bundle',
      items: ['Harry Potter', 'Hermione Granger', 'Ron Weasley'],
      price: 79.99,
      originalPrice: 90.00,
      icon: Flame,
      badge: 'STARTER',
    },
    {
      title: 'Straw Hat Pirates Mini',
      items: ['Luffy Gear 4', 'Zoro', 'Sanji', 'Nami'],
      price: 109.99,
      originalPrice: 125.00,
      icon: Users,
      badge: 'STARTER',
    },
    {
      title: 'Fellowship of the Ring',
      items: ['Frodo', 'Gandalf', 'Aragorn', 'Legolas', 'Gimli'],
      price: 139.99,
      originalPrice: 165.00,
      icon: Users,
    },
    {
      title: 'Akatsuki Mini Collection',
      items: ['Itachi', 'Pain', 'Obito', 'Madara'],
      price: 119.99,
      originalPrice: 140.00,
      icon: Flame,
    },
    {
      title: 'Disney Princesses Bundle',
      items: ['Elsa', 'Anna', 'Belle', 'Ariel', 'Jasmine'],
      price: 129.99,
      originalPrice: 150.00,
      icon: Sparkles,
    },
  ];

  const almostOutBundles: Bundle[] = [
    {
      title: 'Classic Horror Icons',
      items: ['Freddy Krueger', 'Jason Voorhees', 'Michael Myers'],
      price: 199.99,
      originalPrice: 230.00,
      icon: Ghost,
      badge: 'ALMOST OUT',
    },
    {
      title: 'Star Wars Originals',
      items: ['Luke Skywalker', 'Princess Leia', 'Han Solo', 'Darth Vader'],
      price: 149.99,
      originalPrice: 170.00,
      icon: Sparkles,
      badge: 'ALMOST OUT',
    },
  ];

  const getBadgeVariant = (badge?: string) => {
    switch (badge) {
      case 'LIMITED':
      case 'POPULAR':
        return 'default';
      case 'STARTER':
        return 'secondary';
      case 'ALMOST OUT':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4" data-testid="text-page-title">
          Curated Bundles
        </h1>
        <p className="text-lg text-muted-foreground">
          Save on premium collections — handpicked sets for collectors
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          Premium Collections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bundles.map((bundle, index) => (
            <Card key={index} className="p-6 hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-bundle-${index}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <bundle.icon className="h-6 w-6 text-primary" />
                </div>
                {bundle.badge && (
                  <Badge variant={getBadgeVariant(bundle.badge)}>
                    {bundle.badge}
                  </Badge>
                )}
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3" data-testid="text-bundle-title">
                {bundle.title}
              </h3>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Includes:</p>
                <ul className="space-y-1">
                  {bundle.items.map((item, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-heading font-bold text-primary" data-testid="text-bundle-price">
                  ${bundle.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  ${bundle.originalPrice.toFixed(2)}
                </span>
                <Badge variant="outline" className="ml-auto">
                  Save ${(bundle.originalPrice - bundle.price).toFixed(2)}
                </Badge>
              </div>
              <Button
                className="w-full"
                onClick={() => console.log('Pre-order bundle:', bundle.title)}
                data-testid="button-preorder"
              >
                Pre-Order Bundle
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-2">
          <Flame className="h-8 w-8 text-destructive" />
          Almost Out of Stock
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {almostOutBundles.map((bundle, index) => (
            <Card key={index} className="p-6 border-destructive/50 hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-almost-out-${index}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-destructive/10">
                  <bundle.icon className="h-6 w-6 text-destructive" />
                </div>
                {bundle.badge && (
                  <Badge variant="destructive">
                    {bundle.badge}
                  </Badge>
                )}
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3" data-testid="text-bundle-title">
                {bundle.title}
              </h3>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Includes:</p>
                <ul className="space-y-1">
                  {bundle.items.map((item, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="text-destructive">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-heading font-bold text-primary" data-testid="text-bundle-price">
                  ${bundle.price.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  ${bundle.originalPrice.toFixed(2)}
                </span>
              </div>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => console.log('Pre-order bundle:', bundle.title)}
                data-testid="button-preorder-urgent"
              >
                Pre-Order Now
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
