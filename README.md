# En Güvenilir - Hizmet Sağlayıcıları Uygulaması

Türkiye'nin 81 ilinde güvenilir hizmet sağlayıcılarını bulmanızı sağlayan React Native uygulaması.

## 🚀 Özellikler

- **81 İl Desteği**: Türkiye'nin tüm illerinde hizmet sağlayıcıları
- **12 Hizmet Kategorisi**: Çilingir, Elektrikçi, Su Tesisatçısı, Klima Teknisyeni, Temizlik, Nakliye, Boya Badana, Marangoz, Seramikçi, Camcı, Beyaz Eşya, Güvenlik
- **Konum Tabanlı Arama**: Mevcut konumunuza en yakın hizmet sağlayıcılarını bulun
- **Detaylı Profiller**: Hizmet sağlayıcılarının detaylı bilgileri, çalışma saatleri, fiyatları
- **Değerlendirme Sistemi**: Puanlama ve yorum sistemi
- **Favoriler**: Beğendiğiniz hizmet sağlayıcılarını kaydedin
- **Filtreleme**: Puan, mesafe, müsaitlik durumu gibi kriterlere göre filtreleme
- **İletişim**: Doğrudan arama ve mesaj gönderme

## 📱 Ekranlar

### Ana Sayfa
- Konum seçimi
- Hizmet kategorileri
- Hızlı erişim butonları
- Popüler hizmetler

### Hizmet Listesi
- Kategori bazlı hizmet sağlayıcıları
- Arama ve filtreleme
- Mesafe ve puan bilgileri

### Hizmet Detayı
- Detaylı profil bilgileri
- Çalışma saatleri
- Sunulan hizmetler
- Değerlendirmeler
- İletişim bilgileri

### Profil
- Kullanıcı bilgileri
- Favori hizmetler
- Son aramalar
- Ayarlar

### Konum Seçimi
- 81 il listesi
- Bölge bazlı filtreleme
- Popüler şehirler

## 🛠️ Teknolojiler

- **React Native**: Mobil uygulama geliştirme
- **Expo**: Geliştirme ve dağıtım platformu
- **React Navigation**: Sayfa geçişleri
- **Expo Location**: Konum servisleri
- **Expo Vector Icons**: İkonlar
- **React Native Star Rating**: Puanlama bileşeni

## 📦 Kurulum

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd enguvenilir-app
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Uygulamayı başlatın:
```bash
npx expo start
```

## 🚀 Çalıştırma

### Geliştirme Modu
```bash
npx expo start
```

### Android
```bash
npx expo start --android
```

### iOS
```bash
npx expo start --ios
```

### Web
```bash
npx expo start --web
```

## 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
│   ├── ServiceCategoryCard.js
│   ├── ServiceProviderCard.js
│   ├── LocationSelector.js
│   ├── QuickActions.js
│   └── FilterModal.js
├── screens/            # Uygulama ekranları
│   ├── HomeScreen.js
│   ├── ServiceListScreen.js
│   ├── ServiceDetailScreen.js
│   ├── ProfileScreen.js
│   └── LocationScreen.js
├── data/               # Veri dosyaları
│   └── mockData.js
├── constants/          # Sabitler
│   ├── cities.js
│   └── services.js
├── utils/              # Yardımcı fonksiyonlar
└── services/           # API servisleri
```

## 🎨 Tasarım Özellikleri

- **Modern UI/UX**: Kullanıcı dostu arayüz
- **Responsive Design**: Farklı ekran boyutlarına uyum
- **Renk Paleti**: Profesyonel mavi tonları
- **İkonlar**: Expo Vector Icons kullanımı
- **Animasyonlar**: Smooth geçişler

## 📊 Veri Yapısı

### Hizmet Sağlayıcısı
```javascript
{
  id: number,
  name: string,
  category: string,
  city: string,
  district: string,
  address: string,
  phone: string,
  email: string,
  rating: number,
  reviewCount: number,
  priceRange: string,
  distance: number,
  isVerified: boolean,
  isAvailable: boolean,
  workingHours: object,
  services: array,
  description: string,
  images: array,
  reviews: array
}
```

## 🔧 Geliştirme Notları

- Bileşenler modüler yapıda tasarlanmıştır
- Her bileşen maksimum 100 satır olacak şekilde parçalanmıştır
- Veri yönetimi mock data ile yapılmıştır
- Gerçek API entegrasyonu için `src/services/` klasörü hazırlanmıştır

## 📱 Desteklenen Platformlar

- ✅ Android
- ✅ iOS
- ✅ Web

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.

---

**En Güvenilir** - Türkiye'nin en güvenilir hizmet sağlayıcıları uygulaması 🏠✨
