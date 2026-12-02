import { assetPath } from '../utils/assets'

/**
 * Canonical service list. Cards and the booking select both read from here.
 * Prices are fictional sample content (see 06 §7).
 * @typedef {{ id: string, name: string, description: string, price: number, priceLabel: string, recommended?: boolean, image: { src: string, alt: string, width: number, height: number } }} Service
 * @type {Service[]}
 */
export const services = [
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    description: 'Haircut and styling',
    price: 75000,
    priceLabel: 'Rp75.000',
    recommended: true,
    image: {
      src: assetPath('images/service-hair-styling.webp'),
      alt: 'Tangan penata rambut menyisir rambut panjang',
      width: 800,
      height: 600,
    },
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    description: 'Hair colouring service',
    price: 250000,
    priceLabel: 'Rp250.000',
    image: {
      src: assetPath('images/service-hair-coloring.webp'),
      alt: 'Rambut yang sedang diwarnai dengan kuas pewarna di atas lembaran foil',
      width: 800,
      height: 600,
    },
  },
  {
    id: 'nail-treatment',
    name: 'Nail Treatment',
    description: 'Nail care treatment',
    price: 85000,
    priceLabel: 'Rp85.000',
    image: {
      src: assetPath('images/service-nail-treatment.webp'),
      alt: 'Tangan dengan kuku berwarna netral yang tertata rapi',
      width: 800,
      height: 600,
    },
  },
  {
    id: 'facial-treatment',
    name: 'Facial Treatment',
    description: 'Facial skin-care treatment',
    price: 150000,
    priceLabel: 'Rp150.000',
    image: {
      src: assetPath('images/service-facial-treatment.webp'),
      alt: 'Perlengkapan perawatan wajah netral tertata di atas handuk putih',
      width: 800,
      height: 600,
    },
  },
]

export const serviceIds = services.map((service) => service.id)
