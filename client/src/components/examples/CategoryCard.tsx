import CategoryCard from '../CategoryCard';
import { Sparkles } from 'lucide-react';

export default function CategoryCardExample() {
  return (
    <div className="w-full max-w-xs p-8">
      <CategoryCard title="Anime" icon={Sparkles} count={156} />
    </div>
  );
}
