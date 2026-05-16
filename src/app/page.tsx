'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const featuredCollections = [
  {
    id: 1,
    name: 'Luxury Collection',
    image: '/images/Screen Shot 2025-05-14 at 4.19.22 PM.png',
    description: 'Exclusive fragrances for the discerning connoisseur',
    category: 'Luxury'
  },
  {
    id: 2,
    name: 'Seasonal Scents',
    image: '/images/Screen Shot 2025-05-14 at 4.19.27 PM.png',
    description: 'Fresh and vibrant fragrances for every season',
    category: 'Seasonal'
  },
  {
    id: 3,
    name: 'Classic Elegance',
    image: '/images/Screen Shot 2025-05-14 at 4.19.34 PM.png',
    description: 'Timeless scents that never go out of style',
    category: 'Classic'
  },
  {
    id: 4,
    name: 'Oriental Treasures',
    image: '/images/Screen Shot 2025-05-14 at 4.19.47 PM.png',
    description: 'Rich and exotic fragrances from the East',
    category: 'Oriental'
  },
  {
    id: 5,
    name: 'Floral Dreams',
    image: '/images/Screen Shot 2025-05-14 at 4.19.58 PM.png',
    description: 'Delicate and romantic floral compositions',
    category: 'Floral'
  },
  {
    id: 6,
    name: 'Woody Essence',
    image: '/images/Screen Shot 2025-05-14 at 4.20.07 PM.png',
    description: 'Warm and sophisticated woody fragrances',
    category: 'Woody'
  }
];

const instagramPosts = [
  {
    id: 1,
    image: '/images/Screen Shot 2025-05-14 at 4.20.21 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'New Arrivals'
  },
  {
    id: 2,
    image: '/images/Screen Shot 2025-05-14 at 4.20.32 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'Best Sellers'
  },
  {
    id: 3,
    image: '/images/Screen Shot 2025-05-14 at 4.20.39 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'Limited Edition'
  },
  {
    id: 4,
    image: '/images/Screen Shot 2025-05-14 at 4.20.46 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'Customer Favorites'
  },
  {
    id: 5,
    image: '/images/Screen Shot 2025-05-14 at 4.20.54 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'Special Offers'
  },
  {
    id: 6,
    image: '/images/Screen Shot 2025-05-14 at 4.21.01 PM.png',
    link: 'https://www.instagram.com/de_perfumania/',
    caption: 'Behind the Scenes'
  }
];

export default function Home() {
  const [activeCollection, setActiveCollection] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-10" />
        <div className="relative z-20 text-center text-white px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400">
              Deperfumania
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up delay-100">Discover Your Signature Scent</p>
          <Link 
            href="/products" 
            className="bg-gradient-to-r from-amber-400 to-amber-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:from-amber-500 hover:to-amber-700 transition-all duration-300 hover:scale-105 transform hover:shadow-lg animate-slide-up delay-200"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4 animate-fade-in">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-800">
            Featured Collections
          </span>
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto animate-fade-in delay-100">
          Explore our carefully curated collections of premium fragrances, each telling its own unique story
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCollections.map((collection) => (
            <div 
              key={collection.id} 
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500"
              onMouseEnter={() => setActiveCollection(collection.id)}
              onMouseLeave={() => setActiveCollection(null)}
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
                    <p className="text-sm text-gray-200">{collection.description}</p>
                    <Link 
                      href={`/collections/${collection.id}`}
                      className="inline-block mt-4 text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors duration-300"
                    >
                      Explore Collection →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-800">
              Follow Us on Instagram
            </span>
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto animate-fade-in delay-100">
            Stay updated with our latest collections, behind-the-scenes moments, and exclusive offers
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-center justify-center">
                  <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-lg font-semibold text-amber-300">{post.caption}</p>
                    <p className="text-sm mt-2 text-gray-200">View on Instagram</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-12 animate-fade-in delay-200">
            <a
              href="https://www.instagram.com/de_perfumania/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-amber-600 hover:text-amber-700 transition-colors duration-300"
            >
              <span className="mr-2">@de_perfumania</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-amber-800">
              About Deperfumania
            </span>
          </h2>
          <p className="text-lg text-center max-w-3xl mx-auto text-gray-600 animate-fade-in delay-100">
            We are passionate about bringing you the finest selection of luxury perfumes from around the world. 
            Our curated collection represents the perfect blend of timeless classics and contemporary masterpieces.
          </p>
          <div className="mt-12 flex justify-center animate-fade-in delay-200">
            <Link 
              href="/about"
              className="inline-flex items-center text-amber-600 hover:text-amber-700 transition-colors duration-300"
            >
              <span className="mr-2">Learn More About Us</span>
              <svg className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 