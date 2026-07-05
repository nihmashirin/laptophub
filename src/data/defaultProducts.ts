import { Laptop } from '../types';

export const DEFAULT_LAPTOPS: Laptop[] = [
  {
    id: '1',
    name: 'Asus ROG Zephyrus G14',
    brand: 'Asus',
    category: 'Gaming Laptop',
    price: 5999,
    originalPrice: 6599,
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    description: 'The Zephyrus G14 is an absolute beast, packing an AMD Ryzen 9 processor and NVIDIA RTX 4070 graphics into a sleek, ultra-portable 14-inch chassis. Featuring a dazzling 120Hz ROG Nebula Display and incredibly long-lasting battery life for a gaming rig, it bridges the gap between raw gaming horsepower and professional versatility perfectly.',
    specs: {
      processor: 'AMD Ryzen 9 7940HS',
      ram: '16GB DDR5 4800MHz',
      storage: '1TB PCIe 4.0 NVMe SSD',
      graphics: 'NVIDIA GeForce RTX 4070 8GB',
      screen: '14" QHD+ (2560 x 1600) 165Hz ROG Nebula'
    },
    isNewArrival: true
  },
  {
    id: '2',
    name: 'Apple MacBook Air M3',
    brand: 'Apple',
    category: 'MacBook',
    price: 3999,
    originalPrice: 4399,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    description: 'The ultra-thin, incredibly light MacBook Air now gets supercharged by the Apple M3 chip. Delivering lightning-fast CPU and GPU speeds, an outstanding Liquid Retina display, and up to 18 hours of fanless, silent battery life. This is the ultimate portable device for college, office, and creative workflows on the go.',
    specs: {
      processor: 'Apple M3 Chip (8-core CPU, 10-core GPU)',
      ram: '8GB Unified Memory',
      storage: '512GB Superfast SSD',
      graphics: 'Integrated Apple M3 10-Core',
      screen: '13.6" Liquid Retina Display with True Tone'
    },
    isNewArrival: true
  },
  {
    id: '3',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    brand: 'Lenovo',
    category: 'Business Laptop',
    price: 6999,
    originalPrice: 7699,
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    description: 'The pinnacle of business notebooks, the ThinkPad X1 Carbon features a premium carbon-fiber reinforced chassis, legendary keyboard comfort, and enterprise-grade security. Driven by Intel Core Ultra processors and optimized for peak efficiency and secure videoconferencing, it is the corporate gold standard.',
    specs: {
      processor: 'Intel Core Ultra 7 155U',
      ram: '32GB LPDDR5x 6400MHz',
      storage: '1TB PCIe Gen 4 NVMe SSD',
      graphics: 'Intel Graphics',
      screen: '14" WUXGA (1920 x 1200) IPS Anti-glare'
    },
    isNewArrival: false
  },
  {
    id: '4',
    name: 'Dell XPS 13 OLED',
    brand: 'Dell',
    category: 'Business Laptop',
    price: 5149,
    originalPrice: 5699,
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
    description: 'Machined from aluminum and glass, the Dell XPS 13 features an expansive InfinityEdge 3.5K OLED touch screen. Its modern bezel-less visual presentation, combined with Core Ultra power, offers an unparalleled visual workspace for demanding professionals who refuse to compromise on design aesthetics.',
    specs: {
      processor: 'Intel Core Ultra 7 155H',
      ram: '16GB LPDDR5x Dual Channel',
      storage: '512GB M.2 PCIe NVMe SSD',
      graphics: 'Intel Arc Graphics',
      screen: '13.4" 3.5K (3456 x 2160) OLED InfinityEdge Touch'
    },
    isNewArrival: true
  },
  {
    id: '5',
    name: 'HP Pavilion Plus 14',
    brand: 'HP',
    category: 'Student Laptop',
    price: 2749,
    originalPrice: 3119,
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
    description: 'Perfect for lectures, research, and casual entertainment, the HP Pavilion Plus offers an elegant aluminum build, a premium OLED 120Hz display, and robust AMD Ryzen processors. It gives students premium, pro-tier specs like rich audio by B&O and dynamic battery fast charging, all at an accessible cost.',
    specs: {
      processor: 'AMD Ryzen 7 7840U',
      ram: '16GB LPDDR5x',
      storage: '1TB PCIe NVMe SSD',
      graphics: 'AMD Radeon 780M',
      screen: '14" 2.8K (2880 x 1800) OLED 120Hz'
    },
    isNewArrival: true
  },
  {
    id: '6',
    name: 'MSI Raider GE78 HX',
    brand: 'MSI',
    category: 'Gaming Laptop',
    price: 9199,
    originalPrice: 10299,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    description: 'A desktop replacement laptop with no compromises. Features the top-of-the-line Intel Core i9 HX processor and NVIDIA RTX 4080. Adorned with a striking RGB light bar, mechanical-feel steelseries keyboard, and supreme thermal architecture, it crushes any AAA game and intensive 3D rendering workflow instantly.',
    specs: {
      processor: 'Intel Core i9-14900HX',
      ram: '32GB DDR5 Dual Channel',
      storage: '2TB NVMe PCIe Gen4 SSD',
      graphics: 'NVIDIA GeForce RTX 4080 12GB',
      screen: '17" QHD+ (2560 x 1600) 240Hz 100% DCI-P3'
    },
    isNewArrival: false
  },
  {
    id: '7',
    name: 'Apple MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'MacBook',
    price: 12849,
    originalPrice: 13949,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80', // Same high quality macbook image
    description: 'The ultimate professional workstation for developers, video editors, and machine learning engineers. With the M3 Max chip, it supports up to four external displays, features hardware-accelerated ray tracing, a breathtaking Liquid Retina XDR display, and unmatched performance that remains identical even when unplugged.',
    specs: {
      processor: 'Apple M3 Max Chip (16-core CPU, 40-core GPU)',
      ram: '48GB Unified Memory',
      storage: '1TB Ultra-Fast SSD',
      graphics: 'Integrated Apple M3 Max 40-Core',
      screen: '16.2" Liquid Retina XDR display (3456 x 2234)'
    },
    isNewArrival: false
  },
  {
    id: '8',
    name: 'Lenovo IdeaPad Slim 3',
    brand: 'Lenovo',
    category: 'Student Laptop',
    price: 1799,
    originalPrice: 2199,
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
    description: 'An exceptional value laptop built to survive daily campus commutes. Light, thin, and ruggedly constructed, it offers comfortable typing, a clear anti-glare screen for outdoor study, physical privacy shutter for the webcam, and a battery engineered to last through back-to-back classes easily.',
    specs: {
      processor: 'Intel Core i5-1335U',
      ram: '8GB LPDDR5',
      storage: '512GB PCIe SSD',
      graphics: 'Intel UHD Graphics',
      screen: '15.6" FHD (1920 x 1080) IPS Touch'
    },
    isNewArrival: false
  },
  {
    id: '9',
    name: 'Razer Blade 16',
    brand: 'Razer',
    category: 'Gaming Laptop',
    price: 11999,
    originalPrice: 12999,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    description: 'Equipped with the phenomenal Intel Core i9 processor and an NVIDIA RTX 4090 GPU, the Razer Blade 16 features the world’s first dual-mode Mini-LED display, shifting between ultra-crisp 4K 120Hz or high-speed FHD+ 240Hz.',
    specs: {
      processor: 'Intel Core i9-14900HX',
      ram: '32GB DDR5 5600MHz',
      storage: '2TB PCIe 4.0 NVMe SSD',
      graphics: 'NVIDIA GeForce RTX 4090 16GB',
      screen: '16" Dual-Mode Mini-LED (4K 120Hz / FHD+ 240Hz)'
    },
    isNewArrival: true
  },
  {
    id: '10',
    name: 'Microsoft Surface Laptop 6',
    brand: 'Microsoft',
    category: 'Student Laptop',
    price: 4399,
    originalPrice: 4799,
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=800&q=80',
    description: 'Featuring a sleek aluminum chassis and Microsoft’s legendary PixelSense touch display, the Surface Laptop 6 delivers exceptional comfort, an ultra-crisp webcam, and high efficiency with the latest Intel Core Ultra processor.',
    specs: {
      processor: 'Intel Core Ultra 5 135H',
      ram: '16GB LPDDR5x',
      storage: '512GB Gen 4 SSD',
      graphics: 'Intel Graphics',
      screen: '13.5" PixelSense Flow Touch (2256 x 1504)'
    },
    isNewArrival: false
  },
  {
    id: '11',
    name: 'HP EliteBook Ultra G1',
    brand: 'HP',
    category: 'Business Laptop',
    price: 6249,
    originalPrice: 6899,
    imageUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    description: 'Powered by the revolutionary Snapdragon X Elite ARM processor, the EliteBook Ultra offers multi-day battery life, blazing-fast AI capabilities, and secure enterprise-tier security wrapped in a beautiful dragonfly blue design.',
    specs: {
      processor: 'Snapdragon X Elite X1E-78-100',
      ram: '16GB LPDDR5x 8448MHz',
      storage: '512GB PCIe 4.0 SSD',
      graphics: 'Qualcomm Adreno GPU',
      screen: '14" 2.2K (2240 x 1400) IPS Touch'
    },
    isNewArrival: true
  },
  {
    id: '12',
    name: 'Apple MacBook Pro 14" M3 Pro',
    brand: 'Apple',
    category: 'MacBook',
    price: 7499,
    originalPrice: 8199,
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    description: 'The absolute champion of portable creators, boasting Apple M3 Pro, a gorgeous Space Black finish, stunning Liquid Retina XDR display, and up to 22 hours of silent operation.',
    specs: {
      processor: 'Apple M3 Pro (11-core CPU, 14-core GPU)',
      ram: '18GB Unified Memory',
      storage: '512GB Superfast SSD',
      graphics: 'Integrated Apple M3 Pro 14-Core',
      screen: '14.2" Liquid Retina XDR Display (3024 x 1964)'
    },
    isNewArrival: false
  }
];

export const CATEGORY_METADATA = [
  {
    id: 'Gaming Laptop',
    name: 'Gaming Laptops',
    description: 'Extreme horsepower, high refresh rates, and advanced thermals for gamers and creators.',
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    count: 2
  },
  {
    id: 'Student Laptop',
    name: 'Student Laptops',
    description: 'Lightweight, long battery, and budget-friendly. Engineered for productivity on campus.',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
    count: 2
  },
  {
    id: 'Business Laptop',
    name: 'Business Laptops',
    description: 'Secure, durable, and highly reliable. Perfect keyboards and professional, understated aesthetics.',
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=600&q=80',
    count: 2
  },
  {
    id: 'MacBook',
    name: 'MacBooks',
    description: 'Premium craft from Apple. Silently powerful, unmatched battery efficiency, and stunning Retina displays.',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    count: 2
  }
];
