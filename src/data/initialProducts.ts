import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Knalpot ARM LUSTER V2 - Knalpot Kondoman Eksklusif',
    category: 'Knalpot',
    price: 1250000,
    stock: 198,
    description: 'READY STOCK, TANPA PO!!!. Tingkatkan tampilan dan performa motor Anda dengan ARM Luster V2. Dirancang khusus menggunakan model kondoman dengan sentuhan hard chrome untuk memberikan tampilan yang mewah, elegan, serta daya tahan ekstra terhadap korosi.',
    specifications: {
      'Bahan': 'Stainless Steel',
      'Berat': '1.2 kg (Lebih ringan 3kg dari standar)',
      'Kompatibilitas': 'Vario New/Old, Aerox dan NMAX',
      'Tipe': 'Full System',
      'Desain': 'Racing'
    },
    imageUrl: 'https://i.pinimg.com/1200x/c5/e4/85/c5e48552cb613e37c460e498d5e525f5.jpg',
    rating: 4.9,
    reviewsCount: 872,
    isFeatured: true
  },
  {
    id: 'p2',
    name: 'Shockbreaker KTC ONYX DOUBLE',
    category: 'Suspensi',
    price: 1850000,
    stock: 763,
    description: 'Berikan kenyamanan maksimal dan stabilitas berkendara yang lebih baik pada motor kesayangan Anda dengan Shock Breaker KTC Onyx Double. Hadir dengan desain tabung ganda yang sporty dan kokoh, produk original dari KTC Racing ini siap menunjang performa harian maupun tampilan visual motor Anda.',
    specifications: {
      'Tipe': 'KTC Onyx Double Tabung',
      'Panjang': '335 mm',
      'Pengaturan': 'Compression, Rebound, Preload Adjustable',
      'Sertifikasi': 'KTC',
      'Kompatibilitas': 'Aerox, NMAX, Vario, PCX, dan Motor Matic 125-150cc'
    },
    imageUrl: 'https://i.pinimg.com/1200x/82/24/de/8224de35ed755e86a8ac006053cf8db5.jpg',
    rating: 4.8,
    reviewsCount: 232,
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Master Rem RCB S1-FL Radial Original',
    category: 'Pengereman',
    price: 1150000,
    stock: 154,
    description: 'Tingkatkan performa pengereman dan tampilan area kemudi motor Anda dengan Master Rem RCB S1-FL Series (Facelift). Mengusung desain radial modern dengan handle yang bisa disetel, produk original dari Racing Boy (RCB) ini siap memberikan kontrol rem yang jauh lebih pakem, responsif, dan nyaman untuk harian maupun balap.',
    specifications: {
      'Piston Diameter': '14 mm',
      'Bahan': 'Alumunium Forged Alloy',
      'Kelengkapan': 'Baut Banjo, Seal Tembaga, Microswitch Lampu Rem'
    },
    imageUrl: 'https://i.pinimg.com/1200x/3d/2b/97/3d2b9720272e742c8e6c97bee0351772.jpg',
    rating: 5.0,
    reviewsCount: 732,
    isFeatured: true
  },
  {
    id: 'p4',
    name: 'Karburator Keihin FCR 39 Flat Slide Racing',
    category: 'Mesin',
    price: 9500000,
    stock: 4,
    description: 'Karburator flat-slide kasta tertinggi untuk kebutuhan balap road race maupun drag bike. Desain katup datar meminimalkan turbulensi udara, menghasilkan akselerasi instan tanpa jeda, serta suplai bensin yang sangat presisi pada putaran mesin tinggi.',
    specifications: {
      'Venturi': '39 mm',
      'Sistem Choke': 'Manual Pull-type',
      'Bahan': 'Cast Aluminum Alloy Premium',
      'Jetting': 'Fully Customizable Main Jet & Pilot Jet',
      'Rekomendasi Bahan Bakar': 'Pertamax Turbo / Bensol Balap'
    },
    imageUrl: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 18,
    isFeatured: false
  },
  {
    id: 'p5',
    name: 'Piston Kit BRT Forge Ceramic 63mm',
    category: 'Mesin',
    price: 1850000,
    stock: 15,
    description: 'Piston tempa (forged) berdiameter 63mm yang dipadukan dengan blok silinder keramik super keras. Tahan terhadap temperatur ekstrim dan gesekan tinggi, meningkatkan kompresi ruang bakar untuk tenaga puncak di putaran atas.',
    specifications: {
      'Diameter': '63 mm',
      'Bahan Piston': 'Forged Aluminum Alloys',
      'Pelapis Blok': 'Ceramic ADC12 Coated',
      'Kelengkapan': 'Piston, Ring, Pin Piston, Clip, Gasket',
      'Peningkatan Kubikasi': 'Mencapai 177cc - 183cc'
    },
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 42,
    isFeatured: false
  },
  {
    id: 'p6',
    name: 'Velg Racing RCB SP522 Matte Gold',
    category: 'Aksesoris',
    price: 2600000,
    stock: 8,
    description: 'Velg balap palang 5 terpopuler dari Racing Boy (RCB). Terbuat dari bahan alloy berkualitas tinggi yang sangat ringan namun kokoh, sangat menunjang kelincahan menikung (handling) serta mempercepat akselerasi putaran roda.',
    specifications: {
      'Model': 'SP522 Palang 5',
      'Ukuran Depan': '1.60 x 17 Inch',
      'Ukuran Belakang': '1.85 x 17 Inch',
      'Warna': 'Matte Gold Anodized',
      'Kompatibilitas': 'Yamaha Jupiter MX, Vega, Honda Supra GTR'
    },
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 57,
    isFeatured: true
  },
  {
    id: 'p7',
    name: 'ECU aRacer SpeedTek RC Super X Complete',
    category: 'Kelistrikan',
    price: 11200000,
    stock: 4,
    description: 'Engine Control Unit (ECU) balap tercanggih dengan fitur pemetaan injeksi bahan bakar dan pengapian real-time. Dilengkapi konektivitas Bluetooth untuk tuning nirkabel menggunakan smartphone, pelacakan GPS, serta fitur Launch Control balap.',
    specifications: {
      'Prosesor': 'Dual-Core High-Speed Microcontroller',
      'Tuning Interface': 'aRacer Smart APP (iOS / Android)',
      'Fitur Unggulan': 'Launch Control, Traction Control, Pit Limit, Auto-Tune',
      'Tingkat Proteksi': 'IP67 Waterproof & Dustproof'
    },
    imageUrl: 'https://images.unsplash.com/photo-1622329381745-f0fb896f6160?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 31,
    isFeatured: true
  },
  {
    id: 'p8',
    name: 'Busi Racing NGK Laser Iridium IX',
    category: 'Kelistrikan',
    price: 250000,
    stock: 50,
    description: 'Busi berperforma tinggi dengan ujung elektroda berbahan logam mulia Iridium yang sangat tipis (0.6mm). Menjamin percikan api yang fokus, stabil, pembakaran sempurna, serta tarikan mesin yang jauh lebih enteng di putaran bawah maupun atas.',
    specifications: {
      'Bahan Elektroda': 'Laser Iridium & Platinum Ground',
      'Nilai Kalor': 'Tinggi (Cold Type Spark Plug)',
      'Daya Tahan': 'Hingga 50.000 KM',
      'Keunggulan': 'Ignitabilitas Maksimal, Hemat Bahan Bakar'
    },
    imageUrl: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewsCount: 154,
    isFeatured: false
  },
  {
    id: 'p9',
    name: 'Kaliper Brembo GP4-RS Monoblock Radial Caliper',
    category: 'Pengereman',
    price: 15400000,
    stock: 2,
    description: 'Kaliper rem balap monoblok 4-piston radial yang diproduksi menggunakan cetakan tunggal aluminum berdensitas tinggi. Memberikan daya cengkeram pengereman luar biasa tangguh, pembuangan panas optimal, dan bobot yang sangat ringan.',
    specifications: {
      'Konstruksi': 'Monoblock Radial Mount (108mm pitch)',
      'Jumlah Piston': '4 Piston berdiameter 30mm',
      'Bahan': 'Cast Aluminium dengan Finishing Titanium Grey Anodized',
      'Kampas Rem': 'Termasuk Kampas Rem Sintered Balap'
    },
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600',
    rating: 5.0,
    reviewsCount: 9,
    isFeatured: false
  },
  {
    id: 'p10',
    name: 'Rantai Balap DID Racing Chain 415 ERZ Gold',
    category: 'Aksesoris',
    price: 850000,
    stock: 25,
    description: 'Rantai balap super tipis seri ERZ Gold ukuran 415 yang dikembangkan khusus untuk balap profesional Moto3 dan Underbone. Sangat ringan, meminimalkan gesekan dan kehilangan daya (power loss), serta memiliki ketahanan regangan yang luar biasa.',
    specifications: {
      'Ukuran': '415 ERZ (Non O-Ring Balap)',
      'Panjang Rantai': '130 Mata Rantai',
      'Warna': 'Full Gold Anodized Outer & Inner',
      'Kekuatan Tarik': 'Mencapai 20.4 kN'
    },
    imageUrl: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 41,
    isFeatured: false
  }
];
