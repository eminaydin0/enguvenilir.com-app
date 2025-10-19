import { TURKISH_CITIES } from '../constants/cities';
import { SERVICE_CATEGORIES } from '../constants/services';

// Örnek hizmet sağlayıcıları verisi
export const MOCK_SERVICE_PROVIDERS = [
  // Kayseri Çilingirler
  {
    id: 1,
    name: 'Kayseri Güvenlik Çilingir',
    category: 'Çilingir',
    categoryId: 1,
    city: 'Kayseri',
    cityId: 38,
    district: 'Melikgazi',
    address: 'Cumhuriyet Mahallesi, Güvenlik Sokak No:15',
    phone: '+90 352 123 45 67',
    email: 'info@kaysericilingir.com',
    rating: 4.8,
    reviewCount: 127,
    priceRange: '₺50 - ₺200',
    distance: 2.3,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '08:00 - 18:00',
      tuesday: '08:00 - 18:00',
      wednesday: '08:00 - 18:00',
      thursday: '08:00 - 18:00',
      friday: '08:00 - 18:00',
      saturday: '09:00 - 16:00',
      sunday: 'Kapalı'
    },
    services: [
      'Anahtar kopyalama',
      'Kilit açma',
      'Güvenlik kapısı montajı',
      'Kasa açma',
      'Araç anahtarı'
    ],
    description: 'Kayseri\'nin en güvenilir çilingir hizmeti. 7/24 acil müdahale.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f6c5?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 1,
        userName: 'Ahmet Y.',
        rating: 5,
        comment: 'Çok hızlı ve profesyonel hizmet. Teşekkürler!',
        date: '2024-01-15'
      },
      {
        id: 2,
        userName: 'Fatma K.',
        rating: 4,
        comment: 'Fiyat uygun, iş kalitesi iyi.',
        date: '2024-01-10'
      }
    ]
  },
  {
    id: 2,
    name: 'Erciyes Çilingir Hizmetleri',
    category: 'Çilingir',
    categoryId: 1,
    city: 'Kayseri',
    cityId: 38,
    district: 'Kocasinan',
    address: 'Erciyes Mahallesi, Anahtar Sokak No:8',
    phone: '+90 352 234 56 78',
    email: 'info@erciyescilingir.com',
    rating: 4.6,
    reviewCount: 89,
    priceRange: '₺40 - ₺180',
    distance: 3.7,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '07:30 - 19:00',
      tuesday: '07:30 - 19:00',
      wednesday: '07:30 - 19:00',
      thursday: '07:30 - 19:00',
      friday: '07:30 - 19:00',
      saturday: '08:00 - 17:00',
      sunday: 'Kapalı'
    },
    services: [
      'Anahtar kopyalama',
      'Kilit açma',
      'Güvenlik sistemi',
      'Kasa açma'
    ],
    description: 'Erciyes bölgesinde güvenilir çilingir hizmeti.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 3,
        userName: 'Mehmet A.',
        rating: 5,
        comment: 'Gece yarısı geldi, çok memnun kaldım.',
        date: '2024-01-12'
      }
    ]
  },
  // İstanbul Elektrikçiler
  {
    id: 3,
    name: 'İstanbul Elektrik Ustası',
    category: 'Elektrikçi',
    categoryId: 2,
    city: 'İstanbul',
    cityId: 34,
    district: 'Kadıköy',
    address: 'Moda Mahallesi, Elektrik Sokak No:25',
    phone: '+90 216 345 67 89',
    email: 'info@istanbulelektrik.com',
    rating: 4.9,
    reviewCount: 234,
    priceRange: '₺80 - ₺300',
    distance: 1.2,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '08:00 - 20:00',
      tuesday: '08:00 - 20:00',
      wednesday: '08:00 - 20:00',
      thursday: '08:00 - 20:00',
      friday: '08:00 - 20:00',
      saturday: '09:00 - 18:00',
      sunday: '10:00 - 16:00'
    },
    services: [
      'Elektrik tesisatı',
      'Arıza giderme',
      'Aydınlatma',
      'Elektrik panosu'
    ],
    description: 'İstanbul\'un en deneyimli elektrik ustası.',
    images: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 4,
        userName: 'Ayşe M.',
        rating: 5,
        comment: 'Çok profesyonel, sorunumu hızlıca çözdü.',
        date: '2024-01-14'
      }
    ]
  },
  // Ankara Su Tesisatçıları
  {
    id: 4,
    name: 'Ankara Su Tesisatı',
    category: 'Su Tesisatçısı',
    categoryId: 3,
    city: 'Ankara',
    cityId: 6,
    district: 'Çankaya',
    address: 'Kızılay Mahallesi, Su Sokak No:12',
    phone: '+90 312 456 78 90',
    email: 'info@ankarasu.com',
    rating: 4.7,
    reviewCount: 156,
    priceRange: '₺60 - ₺250',
    distance: 4.1,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '08:00 - 18:00',
      tuesday: '08:00 - 18:00',
      wednesday: '08:00 - 18:00',
      thursday: '08:00 - 18:00',
      friday: '08:00 - 18:00',
      saturday: '09:00 - 16:00',
      sunday: 'Kapalı'
    },
    services: [
      'Su tesisatı',
      'Tıkanıklık açma',
      'Musluk tamiri',
      'Klozet montajı'
    ],
    description: 'Ankara\'da güvenilir su tesisatı hizmeti.',
    images: [
      'https://images.unsplash.com/photo-1581578731548-c6a0c3f2f6c5?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 5,
        userName: 'Ali V.',
        rating: 4,
        comment: 'İyi hizmet, zamanında geldi.',
        date: '2024-01-11'
      }
    ]
  },
  // Daha fazla hizmet sağlayıcısı ekleyelim
  {
    id: 5,
    name: 'Kayseri Temizlik Hizmetleri',
    category: 'Temizlik',
    categoryId: 5,
    city: 'Kayseri',
    cityId: 38,
    district: 'Melikgazi',
    address: 'Cumhuriyet Mahallesi, Temizlik Sokak No:25',
    phone: '+90 352 567 89 01',
    email: 'info@kayseritemizlik.com',
    rating: 4.9,
    reviewCount: 89,
    priceRange: '₺100 - ₺400',
    distance: 1.8,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '08:00 - 18:00',
      tuesday: '08:00 - 18:00',
      wednesday: '08:00 - 18:00',
      thursday: '08:00 - 18:00',
      friday: '08:00 - 18:00',
      saturday: '09:00 - 16:00',
      sunday: 'Kapalı'
    },
    services: [
      'Ev temizliği',
      'Ofis temizliği',
      'Cam temizliği',
      'Halı yıkama'
    ],
    description: 'Profesyonel temizlik hizmetleri.',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 6,
        userName: 'Zeynep K.',
        rating: 5,
        comment: 'Çok temiz ve düzenli çalışıyorlar.',
        date: '2024-01-13'
      }
    ]
  },
  {
    id: 6,
    name: 'Kayseri Nakliye',
    category: 'Nakliye',
    categoryId: 6,
    city: 'Kayseri',
    cityId: 38,
    district: 'Kocasinan',
    address: 'Erciyes Mahallesi, Nakliye Sokak No:45',
    phone: '+90 352 678 90 12',
    email: 'info@kayserinakliye.com',
    rating: 4.7,
    reviewCount: 156,
    priceRange: '₺200 - ₺800',
    distance: 3.2,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '07:00 - 19:00',
      tuesday: '07:00 - 19:00',
      wednesday: '07:00 - 19:00',
      thursday: '07:00 - 19:00',
      friday: '07:00 - 19:00',
      saturday: '08:00 - 17:00',
      sunday: 'Kapalı'
    },
    services: [
      'Ev taşıma',
      'Eşya nakli',
      'Kargo',
      'Depolama'
    ],
    description: 'Güvenilir nakliye hizmetleri.',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 7,
        userName: 'Murat B.',
        rating: 4,
        comment: 'Eşyalarım güvenle taşındı.',
        date: '2024-01-09'
      }
    ]
  },
  {
    id: 7,
    name: 'Kayseri Boya Ustası',
    category: 'Boya Badana',
    categoryId: 7,
    city: 'Kayseri',
    cityId: 38,
    district: 'Melikgazi',
    address: 'Cumhuriyet Mahallesi, Boya Sokak No:12',
    phone: '+90 352 789 01 23',
    email: 'info@kayseriboya.com',
    rating: 4.8,
    reviewCount: 67,
    priceRange: '₺80 - ₺350',
    distance: 2.1,
    isVerified: true,
    isAvailable: true,
    latitude: 38.7352,
    longitude: 35.4837,
    workingHours: {
      monday: '08:00 - 18:00',
      tuesday: '08:00 - 18:00',
      wednesday: '08:00 - 18:00',
      thursday: '08:00 - 18:00',
      friday: '08:00 - 18:00',
      saturday: '09:00 - 16:00',
      sunday: 'Kapalı'
    },
    services: [
      'İç cephe boyama',
      'Dış cephe boyama',
      'Dekorasyon',
      'Badana'
    ],
    description: 'Profesyonel boya ve badana hizmetleri.',
    images: [
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    ],
    reviews: [
      {
        id: 8,
        userName: 'Fatma S.',
        rating: 5,
        comment: 'Çok güzel boyadı, memnun kaldım.',
        date: '2024-01-08'
      }
    ]
  }
];

// Kullanıcı favorileri
export const MOCK_USER_FAVORITES = [1, 3];

// Kullanıcı profili
export const MOCK_USER_PROFILE = {
  id: 1,
  name: 'Kullanıcı Adı',
  email: 'kullanici@example.com',
  phone: '+90 555 123 45 67',
  city: 'Kayseri',
  cityId: 38,
  district: 'Melikgazi',
  address: 'Cumhuriyet Mahallesi, Örnek Sokak No:1',
  favorites: MOCK_USER_FAVORITES,
  recentSearches: ['Çilingir', 'Elektrikçi', 'Su Tesisatçısı'],
  joinedDate: '2024-01-01'
};

// Hizmet sağlayıcılarını filtreleme fonksiyonları
export const filterServiceProviders = (filters) => {
  let filtered = [...MOCK_SERVICE_PROVIDERS];

  if (filters.cityId) {
    filtered = filtered.filter(provider => provider.cityId === filters.cityId);
  }

  if (filters.categoryId) {
    filtered = filtered.filter(provider => provider.categoryId === filters.categoryId);
  }

  if (filters.district) {
    filtered = filtered.filter(provider => 
      provider.district.toLowerCase().includes(filters.district.toLowerCase())
    );
  }

  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(provider =>
      provider.name.toLowerCase().includes(query) ||
      provider.category.toLowerCase().includes(query) ||
      provider.district.toLowerCase().includes(query) ||
      provider.services.some(service => service.toLowerCase().includes(query))
    );
  }

  if (filters.minRating) {
    filtered = filtered.filter(provider => provider.rating >= filters.minRating);
  }

  if (filters.maxDistance) {
    filtered = filtered.filter(provider => provider.distance <= filters.maxDistance);
  }

  if (filters.isAvailable) {
    filtered = filtered.filter(provider => provider.isAvailable);
  }

  if (filters.isVerified) {
    filtered = filtered.filter(provider => provider.isVerified);
  }

  return filtered;
};

export const getServiceProviderById = (id) => {
  return MOCK_SERVICE_PROVIDERS.find(provider => provider.id === id);
};

export const getServiceProvidersByCity = (cityId) => {
  return MOCK_SERVICE_PROVIDERS.filter(provider => provider.cityId === cityId);
};

export const getServiceProvidersByCategory = (categoryId) => {
  return MOCK_SERVICE_PROVIDERS.filter(provider => provider.categoryId === categoryId);
};

