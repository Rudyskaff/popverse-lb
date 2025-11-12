import Hero from '@/components/Hero';
import ProductShowcase from '@/components/ProductShowcase';
import animeImage from '@assets/generated_images/Anime_Funko_Pop_product_03e764e9.png';
import marvelImage from '@assets/generated_images/Marvel_superhero_Funko_Pop_7e2d68e6.png';
import starWarsImage from '@assets/generated_images/Star_Wars_Funko_Pop_578042d6.png';
import disneyImage from '@assets/generated_images/Disney_Funko_Pop_product_259e7782.png';
import horrorImage from '@assets/generated_images/Horror_Funko_Pop_product_54d4d961.png';
import gamingImage from '@assets/generated_images/Gaming_Funko_Pop_product_702e66dd.png';

export default function HomePage() {
  const bestSellers = [
    {
      id: '1',
      image: animeImage,
      title: 'Naruto Uzumaki',
      collection: 'Anime',
      price: 29.99,
      badge: 'BEST SELLER' as const,
    },
    {
      id: '2',
      image: marvelImage,
      title: 'Iron Man Mark 85',
      collection: 'Marvel',
      price: 34.99,
      badge: 'BEST SELLER' as const,
    },
    {
      id: '3',
      image: starWarsImage,
      title: 'Darth Vader',
      collection: 'Star Wars',
      price: 32.99,
      badge: 'BEST SELLER' as const,
    },
    {
      id: '4',
      image: disneyImage,
      title: 'Mickey Mouse Classic',
      collection: 'Disney',
      price: 27.99,
      badge: 'BEST SELLER' as const,
    },
  ];

  const rarest = [
    {
      id: '5',
      image: horrorImage,
      title: 'Michael Myers (Glow)',
      collection: 'Horror',
      price: 89.99,
      badge: 'RARE' as const,
    },
    {
      id: '6',
      image: gamingImage,
      title: 'Pikachu (Limited Edition)',
      collection: 'Gaming',
      price: 75.99,
      badge: 'RARE' as const,
    },
    {
      id: '7',
      image: marvelImage,
      title: 'Spider-Man (Chrome)',
      collection: 'Marvel',
      price: 69.99,
      badge: 'RARE' as const,
    },
    {
      id: '8',
      image: starWarsImage,
      title: 'Boba Fett (Metallic)',
      collection: 'Star Wars',
      price: 79.99,
      badge: 'RARE' as const,
    },
  ];

  const almostOut = [
    {
      id: '9',
      image: disneyImage,
      title: 'Elsa (Frozen)',
      collection: 'Disney',
      price: 31.99,
      badge: 'LOW STOCK' as const,
    },
    {
      id: '10',
      image: animeImage,
      title: 'Sasuke Uchiha',
      collection: 'Anime',
      price: 29.99,
      badge: 'LOW STOCK' as const,
    },
    {
      id: '11',
      image: gamingImage,
      title: 'Master Chief',
      collection: 'Gaming',
      price: 33.99,
      badge: 'LOW STOCK' as const,
    },
    {
      id: '12',
      image: horrorImage,
      title: 'Pennywise',
      collection: 'Horror',
      price: 36.99,
      badge: 'LOW STOCK' as const,
    },
  ];

  const newArrivals = [
    {
      id: '13',
      image: gamingImage,
      title: 'Elden Ring Character',
      collection: 'Gaming',
      price: 38.99,
      badge: 'NEW' as const,
    },
    {
      id: '14',
      image: animeImage,
      title: 'Demon Slayer Tanjiro',
      collection: 'Anime',
      price: 31.99,
      badge: 'NEW' as const,
    },
    {
      id: '15',
      image: marvelImage,
      title: 'Thor Love & Thunder',
      collection: 'Marvel',
      price: 33.99,
      badge: 'NEW' as const,
    },
    {
      id: '16',
      image: starWarsImage,
      title: 'Mandalorian Grogu',
      collection: 'Star Wars',
      price: 29.99,
      badge: 'NEW' as const,
    },
  ];

  return (
    <div>
      <Hero />
      <ProductShowcase id="best-sellers" title="Best Sellers" products={bestSellers} />
      <ProductShowcase title="Rarest / Hard to Find" products={rarest} />
      <ProductShowcase title="Almost Out of Stock" products={almostOut} />
      <ProductShowcase title="New Arrivals" products={newArrivals} />
    </div>
  );
}
