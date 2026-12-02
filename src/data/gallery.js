import { assetPath } from '../utils/assets'

/**
 * Gallery images. Stock illustrations only, with Indonesian alt text.
 * @type {{ id: string, category: 'interior' | 'hair' | 'nails' | 'skin', src: string, alt: string, width: number, height: number }[]}
 */
export const gallery = [
  {
    id: 'gallery-1',
    category: 'interior',
    src: assetPath('images/gallery-1.webp'),
    alt: 'Sudut salon dengan kursi dan cermin dalam nuansa netral yang hangat',
    width: 800,
    height: 1000,
  },
  {
    id: 'gallery-2',
    category: 'hair',
    src: assetPath('images/gallery-2.webp'),
    alt: 'Gelombang rambut panjang yang tertata rapi, difoto dari belakang',
    width: 800,
    height: 600,
  },
  {
    id: 'gallery-3',
    category: 'nails',
    src: assetPath('images/gallery-3.webp'),
    alt: 'Kuku berwarna netral dengan bentuk yang rapi',
    width: 800,
    height: 600,
  },
  {
    id: 'gallery-4',
    category: 'skin',
    src: assetPath('images/gallery-4.webp'),
    alt: 'Botol perawatan kulit tanpa label merek di atas handuk putih',
    width: 800,
    height: 1000,
  },
  {
    id: 'gallery-5',
    category: 'interior',
    src: assetPath('images/gallery-5.webp'),
    alt: 'Detail tanaman dan rak kayu di ruang salon',
    width: 800,
    height: 600,
  },
  {
    id: 'gallery-6',
    category: 'hair',
    src: assetPath('images/gallery-6.webp'),
    alt: 'Sisir dan gunting di atas meja kayu',
    width: 800,
    height: 600,
  },
]
