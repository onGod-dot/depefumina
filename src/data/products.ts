export interface Product {
  id: string
  name: string
  brand: string
  price: number
  imageUrl: string
  description: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    price: 129.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'A woody aromatic fragrance for the modern man. A woody aromatic fragrance for the modern man.'
  },
  {
    id: '2',
    name: 'La Vie Est Belle',
    brand: 'Lancôme',
    price: 89.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'A gourmand fragrance that celebrates happiness and joy.'
  },
  {
    id: '3',
    name: 'Black Opium',
    brand: 'Yves Saint Laurent',
    price: 99.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'An addictive gourmand fragrance with notes of coffee and vanilla.'
  },
  {
    id: '4',
    name: 'Acqua di Gio',
    brand: 'Giorgio Armani',
    price: 79.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'A fresh, aquatic fragrance inspired by the Mediterranean Sea.'
  },
  {
    id: '5',
    name: 'Good Girl',
    brand: 'Carolina Herrera',
    price: 109.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'A seductive fragrance with notes of jasmine and cocoa.'
  },
  {
    id: '6',
    name: 'Sauvage',
    brand: 'Dior',
    price: 119.99,
    imageUrl: 'https://www.instagram.com/p/C6zXZQNtQYJ/media/?size=l',
    description: 'A radically fresh composition with powerful woody notes.'
  }
] 