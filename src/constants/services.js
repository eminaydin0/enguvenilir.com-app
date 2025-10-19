import { COLORS, SERVICE_COLORS } from './theme';

// Hizmet kategorileri - Modern tasarım ile güncellenmiş
export const SERVICE_CATEGORIES = [
  {
    id: 1,
    name: 'Çilingir',
    icon: 'key',
    color: SERVICE_COLORS.cilingir,
    gradient: ['#FF6B6B', '#FF8E8E'],
    description: 'Anahtar kopyalama, kilit açma, güvenlik sistemleri',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    popular: true
  },
  {
    id: 2,
    name: 'Elektrikçi',
    icon: 'flash',
    color: SERVICE_COLORS.elektrikci,
    gradient: ['#4ECDC4', '#6ED5CD'],
    description: 'Elektrik tesisatı, arıza giderme, aydınlatma',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop',
    popular: true
  },
  {
    id: 3,
    name: 'Su Tesisatçısı',
    icon: 'water',
    color: SERVICE_COLORS.suTesisatci,
    gradient: ['#45B7D1', '#6BC5D8'],
    description: 'Su tesisatı, tıkanıklık açma, musluk tamiri',
    image: 'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f6c5?w=400&h=300&fit=crop',
    popular: true
  },
  {
    id: 4,
    name: 'Klima Teknisyeni',
    icon: 'snow',
    color: SERVICE_COLORS.klima,
    gradient: ['#96CEB4', '#A8D5C1'],
    description: 'Klima montajı, bakım, onarım',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 5,
    name: 'Temizlik',
    icon: 'home',
    color: SERVICE_COLORS.temizlik,
    gradient: ['#FFEAA7', '#FFF0C7'],
    description: 'Ev temizliği, ofis temizliği, cam temizliği',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: true
  },
  {
    id: 6,
    name: 'Nakliye',
    icon: 'car',
    color: SERVICE_COLORS.nakliye,
    gradient: ['#DDA0DD', '#E6B8E6'],
    description: 'Ev taşıma, eşya nakli, kargo',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 7,
    name: 'Boya Badana',
    icon: 'brush',
    color: SERVICE_COLORS.boyaBadana,
    gradient: ['#98D8C8', '#A8E0D0'],
    description: 'İç ve dış cephe boyama, dekorasyon',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 8,
    name: 'Marangoz',
    icon: 'hammer',
    color: SERVICE_COLORS.marangoz,
    gradient: ['#F7DC6F', '#F9E085'],
    description: 'Mobilya yapımı, onarım, montaj',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 9,
    name: 'Seramikçi',
    icon: 'square',
    color: SERVICE_COLORS.seramikci,
    gradient: ['#BB8FCE', '#C7A3D8'],
    description: 'Seramik döşeme, fayans, mozaik',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 10,
    name: 'Camcı',
    icon: 'eye',
    color: SERVICE_COLORS.camci,
    gradient: ['#85C1E9', '#9BCFED'],
    description: 'Cam değişimi, ayna montajı, vitrin',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 11,
    name: 'Beyaz Eşya',
    icon: 'tv',
    color: SERVICE_COLORS.beyazEsya,
    gradient: ['#F8C471', '#FAD085'],
    description: 'Buzdolabı, çamaşır makinesi, bulaşık makinesi',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  },
  {
    id: 12,
    name: 'Güvenlik',
    icon: 'shield',
    color: SERVICE_COLORS.guvenlik,
    gradient: ['#82E0AA', '#96E6B8'],
    description: 'Güvenlik kamerası, alarm sistemi, güvenlik',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
    popular: false
  }
];

export const getServiceById = (id) => {
  return SERVICE_CATEGORIES.find(service => service.id === id);
};

export const getServicesByCategory = (categoryName) => {
  return SERVICE_CATEGORIES.filter(service => 
    service.name.toLowerCase().includes(categoryName.toLowerCase())
  );
};
