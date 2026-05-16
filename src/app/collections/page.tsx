'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useMemo } from 'react'

const collections = [
  {
    id: 1,
    name: 'Luxury Collection',
    image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
    description: 'Exclusive fragrances for the discerning connoisseur',
    category: 'Luxury',
    products: [
      {
        id: 1,
        name: 'Royal Oud',
        image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
        price: '$299',
        description: 'A luxurious blend of oud, sandalwood, and spices'
      },
      {
        id: 7,
        name: 'Mystic Rose',
        image: '/images/Screen Shot 2025-05-14 at 4.20.21 PM.png',
        price: '$289',
        description: 'Enchanting rose with oud undertones'
      }
    ]
  },
  {
    id: 2,
    name: 'Seasonal Scents',
    image: '/images/Screen Shot 2025-05-14 at 4.19.27 PM.png',
    description: 'Fresh and vibrant fragrances for every season',
    category: 'Seasonal',
    products: [
      {
        id: 2,
        name: 'Summer Breeze',
        image: '/images/Screen Shot 2025-05-14 at 4.19.27 PM.png',
        price: '$199',
        description: 'Fresh citrus notes with a hint of sea salt'
      },
      {
        id: 8,
        name: 'Ocean Mist',
        image: '/images/Screen Shot 2025-05-14 at 4.20.32 PM.png',
        price: '$189',
        description: 'Fresh aquatic notes with citrus'
      }
    ]
  },
  {
    id: 3,
    name: 'Classic Elegance',
    image: '/images/Screen Shot 2025-05-14 at 4.19.34 PM.png',
    description: 'Timeless scents that never go out of style',
    category: 'Classic',
    products: [
      {
        id: 3,
        name: 'Classic Elegance',
        image: '/images/Screen Shot 2025-05-14 at 4.19.34 PM.png',
        price: '$249',
        description: 'Timeless blend of rose and jasmine'
      }
    ]
  },
  {
    id: 4,
    name: 'Oriental Treasures',
    image: '/images/Screen Shot 2025-05-14 at 4.19.47 PM.png',
    description: 'Rich and exotic fragrances from the East',
    category: 'Oriental',
    products: [
      {
        id: 4,
        name: 'Oriental Nights',
        image: '/images/Screen Shot 2025-05-14 at 4.19.47 PM.png',
        price: '$279',
        description: 'Rich amber and exotic spices'
      },
      {
        id: 9,
        name: 'Golden Amber',
        image: '/images/Screen Shot 2025-05-14 at 4.20.39 PM.png',
        price: '$269',
        description: 'Rich amber with vanilla and spices'
      }
    ]
  },
  {
    id: 5,
    name: 'Floral Dreams',
    image: '/images/Screen Shot 2025-05-14 at 4.19.58 PM.png',
    description: 'Delicate and romantic floral compositions',
    category: 'Floral',
    products: [
      {
        id: 5,
        name: 'Floral Dream',
        image: '/images/Screen Shot 2025-05-14 at 4.19.58 PM.png',
        price: '$229',
        description: 'Delicate bouquet of spring flowers'
      }
    ]
  },
  {
    id: 6,
    name: 'Woody Essence',
    image: '/images/Screen Shot 2025-05-14 at 4.20.07 PM.png',
    description: 'Warm and sophisticated woody fragrances',
    category: 'Woody',
    products: [
      {
        id: 6,
        name: 'Woody Essence',
        image: '/images/Screen Shot 2025-05-14 at 4.20.07 PM.png',
        price: '$259',
        description: 'Warm cedar and sandalwood notes'
      }
    ]
  }
];

export default function Collections() {
  const [selectedCollection, setSelectedCollection] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'category'>('name');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = useMemo(() => 
    Array.from(new Set(collections.map(collection => collection.category))),
    []
  );

  const filteredCollections = useMemo(() => {
    return collections
      .filter(collection => {
        const matchesSearch = collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            collection.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = !selectedCategory || collection.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return a.category.localeCompare(b.category);
      });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-black/70 via-black/50 to-black/70">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400">
              Our Collections
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 animate-fade-in delay-100">
            Explore our carefully curated collections of premium fragrances
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 bg-white sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="w-full md:w-96">
              <input
                type="text"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === null
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'category')}
              className="px-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="category">Sort by Category</option>
            </select>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredCollections.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium text-gray-900 mb-2">No collections found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCollections.map((collection) => (
                <div 
                  key={collection.id} 
                  className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
                  onMouseEnter={() => setSelectedCollection(collection.id)}
                  onMouseLeave={() => setSelectedCollection(null)}
                >
                  <div className="aspect-square relative">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end">
                      <div className="text-white p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-sm font-medium text-amber-300 mb-2 block">{collection.category}</span>
                        <h3 className="text-2xl font-semibold mb-2">{collection.name}</h3>
                        <p className="text-sm text-gray-200 mb-4">{collection.description}</p>
                        <div className="space-y-2">
                          {collection.products.map((product) => (
                            <div key={product.id} className="flex items-center justify-between">
                              <span className="text-sm">{product.name}</span>
                              <span className="text-amber-300">{product.price}</span>
                            </div>
                          ))}
                        </div>
                        <Link 
                          href={`/collections/${collection.id}`}
                          className="inline-block mt-4 text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors duration-300"
                        >
                          View Collection →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
} 