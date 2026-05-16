'use client'

import Link from 'next/link'
import { useState } from 'react'
import Cart from './Cart'
import Auth from './Auth'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold">
              Deperfumania
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-black">
              Products
            </Link>
            <Link href="/collections" className="text-gray-700 hover:text-black">
              Collections
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-black">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-black">
              Contact
            </Link>
            <button
              onClick={() => setIsAuthOpen(true)}
              className="text-gray-700 hover:text-black"
            >
              Sign In
            </button>
            <Cart />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Cart />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-black"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/products"
              className="block px-3 py-2 text-gray-700 hover:text-black"
            >
              Products
            </Link>
            <Link
              href="/collections"
              className="block px-3 py-2 text-gray-700 hover:text-black"
            >
              Collections
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-700 hover:text-black"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 text-gray-700 hover:text-black"
            >
              Contact
            </Link>
            <button
              onClick={() => {
                setIsMenuOpen(false)
                setIsAuthOpen(true)
              }}
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-black"
            >
              Sign In
            </button>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {isAuthOpen && <Auth onClose={() => setIsAuthOpen(false)} />}
    </nav>
  )
} 