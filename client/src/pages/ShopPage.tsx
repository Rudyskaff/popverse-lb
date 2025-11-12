import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import animeImage from '@assets/generated_images/Anime_Funko_Pop_product_03e764e9.png';
import marvelImage from '@assets/generated_images/Marvel_superhero_Funko_Pop_7e2d68e6.png';
import starWarsImage from '@assets/generated_images/Star_Wars_Funko_Pop_578042d6.png';
import disneyImage from '@assets/generated_images/Disney_Funko_Pop_product_259e7782.png';
import horrorImage from '@assets/generated_images/Horror_Funko_Pop_product_54d4d961.png';
import gamingImage from '@assets/generated_images/Gaming_Funko_Pop_product_702e66dd.png';

const CATEGORIES: Record<string, string[]> = {
  'Anime': ['Naruto', 'Demon Slayer', 'Attack on Titan', 'One Piece', 'Dragon Ball Z', 'My Hero Academia'],
  'Fantasy': ['Harry Potter', 'Lord of the Rings', 'The Hobbit', 'Game of Thrones', 'The Witcher'],
  'Superhero': ['MCU', 'DC', 'Other Comics'],
  'Games': ['Assassin\'s Creed', 'The Last of Us', 'Resident Evil', 'Fortnite', 'Pokémon', 'God of War', 'Mortal Kombat', 'Halo', 'Elden Ring'],
  'Disney': ['Mickey Mouse', 'Princesses', 'Villains', 'Lion King', 'Aladdin', 'Beauty and the Beast', 'Frozen', 'Pirates of the Caribbean', 'Lilo & Stitch', 'DuckTales'],
  'Pixar': ['Toy Story', 'Monsters Inc', 'Finding Nemo', 'Up', 'WALL-E', 'The Incredibles', 'Inside Out', 'Coco', 'Ratatouille'],
  'Horror': ['Michael Myers', 'Freddy Krueger', 'Jason', 'Pennywise', 'Chucky', 'Glow-in-the-Dark Specials'],
  'Movies & Series': ['Star Wars', 'Jurassic Park', 'Jurassic World', 'Avatar', 'The Walking Dead', 'The Godfather', 'Pulp Fiction', 'Friends', 'The Office']
};

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [subCategory, setSubCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [availableSubCategories, setAvailableSubCategories] = useState<string[]>([]);

  useEffect(() => {
    if (category === 'all') {
      setAvailableSubCategories([]);
      setSubCategory('all');
    } else {
      setAvailableSubCategories(CATEGORIES[category] || []);
      setSubCategory('all');
    }
  }, [category]);

  const allProducts = [
    { id: '1', image: animeImage, title: 'Naruto Uzumaki #51', collection: 'Anime', price: 29.99, badge: 'BEST SELLER' as const, category: 'Anime', subCategory: 'Naruto' },
    { id: '2', image: marvelImage, title: 'Iron Man Mark 85', collection: 'Marvel', price: 34.99, badge: 'NEW' as const, category: 'Superhero', subCategory: 'MCU' },
    { id: '3', image: starWarsImage, title: 'Darth Vader', collection: 'Star Wars', price: 32.99, badge: 'RARE' as const, category: 'Movies & Series', subCategory: 'Star Wars' },
    { id: '4', image: disneyImage, title: 'Mickey Mouse Classic', collection: 'Disney', price: 27.99, category: 'Disney', subCategory: 'Mickey Mouse' },
    { id: '5', image: horrorImage, title: 'Michael Myers (Glow)', collection: 'Horror', price: 89.99, badge: 'RARE' as const, category: 'Horror', subCategory: 'Michael Myers' },
    { id: '6', image: gamingImage, title: 'Pikachu #025', collection: 'Gaming', price: 75.99, badge: 'LOW STOCK' as const, category: 'Games', subCategory: 'Pokémon' },
    { id: '7', image: animeImage, title: 'Sasuke Uchiha', collection: 'Anime', price: 29.99, badge: 'LOW STOCK' as const, category: 'Anime', subCategory: 'Naruto' },
    { id: '8', image: marvelImage, title: 'Spider-Man (No Way Home)', collection: 'Marvel', price: 31.99, category: 'Superhero', subCategory: 'MCU' },
    { id: '9', image: disneyImage, title: 'Elsa (Frozen)', collection: 'Disney', price: 28.99, category: 'Disney', subCategory: 'Frozen' },
    { id: '10', image: gamingImage, title: 'Master Chief (Halo)', collection: 'Gaming', price: 35.99, category: 'Games', subCategory: 'Halo' },
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.collection.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.subCategory.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    const matchesSubCategory = subCategory === 'all' || product.subCategory === subCategory;
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8" data-testid="text-page-title">
        Shop All Products
      </h1>

      <div className="mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, collection, or series..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rarity">Rarity</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger data-testid="select-category">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Anime">Anime</SelectItem>
              <SelectItem value="Fantasy">Fantasy</SelectItem>
              <SelectItem value="Superhero">Superhero</SelectItem>
              <SelectItem value="Games">Games</SelectItem>
              <SelectItem value="Disney">Disney</SelectItem>
              <SelectItem value="Pixar">Pixar</SelectItem>
              <SelectItem value="Horror">Horror</SelectItem>
              <SelectItem value="Movies & Series">Movies & Series</SelectItem>
            </SelectContent>
          </Select>

          <Select value={subCategory} onValueChange={setSubCategory} disabled={category === 'all'}>
            <SelectTrigger data-testid="select-subcategory">
              <SelectValue placeholder="Sub-category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sub-categories</SelectItem>
              {availableSubCategories.map((sub) => (
                <SelectItem key={sub} value={sub}>{sub}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground" data-testid="text-no-results">
            No products found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
