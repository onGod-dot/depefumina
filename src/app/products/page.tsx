'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Royal Oud',
    image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
    description: 'A luxurious blend of oud, sandalwood, and spices',
    category: 'Luxury',
    price: '$299'
  },
  {
    id: 2,
    name: 'Summer Breeze',
    image: '/images/Screen Shot 2025-05-14 at 4.19.27 PM.png',
    description: 'Fresh citrus notes with a hint of sea salt',
    category: 'Seasonal',
    price: '$199'
  },
  {
    id: 3,
    name: 'Classic Elegance',
    image: '/images/Screen Shot 2025-05-14 at 4.19.34 PM.png',
    description: 'Timeless blend of rose and jasmine',
    category: 'Classic',
    price: '$249'
  },
  {
    id: 4,
    name: 'Oriental Nights',
    image: '/images/Screen Shot 2025-05-14 at 4.19.47 PM.png',
    description: 'Rich amber and exotic spices',
    category: 'Oriental',
    price: '$279'
  },
  {
    id: 5,
    name: 'Floral Dream',
    image: '/images/Screen Shot 2025-05-14 at 4.19.58 PM.png',
    description: 'Delicate bouquet of spring flowers',
    category: 'Floral',
    price: '$229'
  },
  {
    id: 6,
    name: 'Woody Essence',
    image: '/images/Screen Shot 2025-05-14 at 4.20.07 PM.png',
    description: 'Warm cedar and sandalwood notes',
    category: 'Woody',
    price: '$259'
  },
  {
    id: 7,
    name: 'Mystic Rose',
    image: '/images/Screen Shot 2025-05-14 at 4.20.21 PM.png',
    description: 'Enchanting rose with oud undertones',
    category: 'Luxury',
    price: '$289'
  },
  {
    id: 8,
    name: 'Ocean Mist',
    image: '/images/Screen Shot 2025-05-14 at 4.20.32 PM.png',
    description: 'Fresh aquatic notes with citrus',
    category: 'Seasonal',
    price: '$189'
  },
  {
    id: 9,
    name: 'Golden Amber',
    image: '/images/Screen Shot 2025-05-14 at 4.20.39 PM.png',
    description: 'Rich amber with vanilla and spices',
    category: 'Oriental',
    price: '$269'
  }
];

export default function Products() {
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(products.map(product => product.category)));

  const filteredProducts = selectedCategory
    ? products.filter(product => product.category === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-black/70 via-black/50 to-black/70">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400">
              Our Products
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 animate-fade-in delay-100">
            Discover our exquisite collection of premium fragrances
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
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
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
                onMouseEnter={() => setActiveProduct(product.id)}
                onMouseLeave={() => setActiveProduct(null)}
              >
                <div className="aspect-square relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-end">
                    <div className="text-white p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-sm font-medium text-amber-300 mb-2 block">{product.category}</span>
                      <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-200 mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-amber-300">{product.price}</span>
                        <button className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-amber-600 transition-colors duration-300">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
} 