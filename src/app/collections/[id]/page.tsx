'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState } from 'react'

// Import the collections data from a shared file
const collections = [
  {
    id: 1,
    name: 'Luxury Collection',
    image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
    description: 'Exclusive fragrances for the discerning connoisseur',
    category: 'Luxury',
    longDescription: 'Our Luxury Collection represents the pinnacle of perfumery, featuring rare and precious ingredients sourced from around the world. Each fragrance is crafted with meticulous attention to detail, creating scents that are both distinctive and timeless.',
    products: [
      {
        id: 1,
        name: 'Royal Oud',
        image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
        price: '$299',
        description: 'A luxurious blend of oud, sandalwood, and spices',
        notes: ['Oud', 'Sandalwood', 'Cardamom', 'Amber'],
        size: '100ml'
      },
      {
        id: 7,
        name: 'Mystic Rose',
        image: '/images/Screen Shot 2025-05-14 at 4.20.21 PM.png',
        price: '$289',
        description: 'Enchanting rose with oud undertones',
        notes: ['Damask Rose', 'Oud', 'Saffron', 'Musk'],
        size: '100ml'
      }
    ]
  },
  // ... other collections data ...
];

export default function CollectionPage() {
  const params = useParams();
  const collectionId = Number(params.id);
  const collection = collections.find(c => c.id === collectionId);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Collection Not Found</h1>
          <Link href="/collections" className="text-amber-500 hover:text-amber-600">
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-black/70 via-black/50 to-black/70">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-xl overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="text-white">
              <span className="text-sm font-medium text-amber-300 mb-2 block">{collection.category}</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400">
                  {collection.name}
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">{collection.longDescription}</p>
              <Link 
                href="/collections"
                className="inline-flex items-center text-amber-300 hover:text-amber-200 transition-colors duration-300"
              >
                ← Back to Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Collection Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collection.products.map((product) => (
              <div 
                key={product.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
                onMouseEnter={() => setSelectedProduct(product.id)}
                onMouseLeave={() => setSelectedProduct(null)}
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
                      <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-200 mb-4">{product.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Size</span>
                          <span className="text-amber-300">{product.size}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Price</span>
                          <span className="text-amber-300">{product.price}</span>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium mb-2">Notes</h4>
                        <div className="flex flex-wrap gap-2">
                          {product.notes.map((note, index) => (
                            <span 
                              key={index}
                              className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-300"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button className="w-full bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-amber-600 transition-colors duration-300">
                        Add to Cart
                      </button>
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