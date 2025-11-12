import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  icon: LucideIcon;
  count: number;
  onClick?: () => void;
}

export default function CategoryCard({ title, icon: Icon, count, onClick }: CategoryCardProps) {
  return (
    <Card
      className="p-6 hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer group"
      onClick={() => {
        console.log('Category clicked:', title);
        onClick?.();
      }}
      data-testid={`card-category-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-heading font-semibold mb-1" data-testid="text-category-title">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground" data-testid="text-category-count">
            {count} items
          </p>
        </div>
      </div>
    </Card>
  );
}
