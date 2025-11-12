import ProductShowcase from '../ProductShowcase';
import animeImage from '@assets/generated_images/Anime_Funko_Pop_product_03e764e9.png';
import marvelImage from '@assets/generated_images/Marvel_superhero_Funko_Pop_7e2d68e6.png';
import starWarsImage from '@assets/generated_images/Star_Wars_Funko_Pop_578042d6.png';
import disneyImage from '@assets/generated_images/Disney_Funko_Pop_product_259e7782.png';

export default function ProductShowcaseExample() {
  const products = [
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
      badge: 'NEW' as const,
    },
    {
      id: '3',
      image: starWarsImage,
      title: 'Darth Vader',
      collection: 'Star Wars',
      price: 32.99,
      badge: 'RARE' as const,
    },
    {
      id: '4',
      image: disneyImage,
      title: 'Mickey Mouse',
      collection: 'Disney',
      price: 27.99,
    },
  ];

  return <ProductShowcase title="Best Sellers" products={products} />;
}
