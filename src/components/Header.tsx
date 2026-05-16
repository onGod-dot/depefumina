'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SignInModal from './SignInModal'

export default function Header() {
  const [isSignInOpen, setIsSignInOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">Deperfumania</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-amber-500 transition-colors duration-300">
                Home
              </Link>
              <Link href="/collections" className="text-gray-700 hover:text-amber-500 transition-colors duration-300">
                Collections
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-amber-500 transition-colors duration-300">
                Products
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-amber-500 transition-colors duration-300">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-amber-500 transition-colors duration-300">
                Contact
              </Link>
            </div>
          </div>

          {/* Sign In Button */}
          <div className="hidden md:block">
            <button
              onClick={() => setIsSignInOpen(true)}
              className="rounded-full bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 transition-colors duration-300"
            >
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="block h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className="md:hidden" id="mobile-menu">
        <div className="space-y-1 px-2 pb-3 pt-2">
          <Link href="/" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500">
            Home
          </Link>
          <Link href="/collections" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500">
            Collections
          </Link>
          <Link href="/products" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500">
            Products
          </Link>
          <Link href="/about" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500">
            About
          </Link>
          <Link href="/contact" className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500">
            Contact
          </Link>
          <button
            onClick={() => setIsSignInOpen(true)}
            className="block w-full rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-amber-500"
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Sign In Modal */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </header>
  )
} 