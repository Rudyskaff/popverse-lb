import ProductCard from '../ProductCard';
import heroImage from '@assets/generated_images/Anime_Funko_Pop_product_03e764e9.png';

export default function ProductCardExample() {
  return (
    <div className="w-full max-w-sm p-8">
      <ProductCard
        id="1"
        image={heroImage}
        title="Naruto Uzumaki"
        collection="Anime Collection"
        price={29.99}
        badge="BEST SELLER"
        onAddToCart={() => console.log('Added to cart')}
      />
    </div>
  );
}
