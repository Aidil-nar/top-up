import { NavLink, TopUpPackage, TopUpPass } from '@/types';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 📌 Navigation Links
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const NAV_LINKS: NavLink[] = [
  { label: 'Beranda',    href: '/#hero' },
  { label: 'Top Up',     href: '/#topup-form' },
  { label: 'Cara Top Up', href: '/#topup-how' },
  { label: 'Testimoni', href: '/#testimonials' },
  { label: 'FAQ',       href: '/#faq' },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 💎 Top Up Diamond MLBB Packages
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const TOPUP_PACKAGES: TopUpPackage[] = [
  // ── Small Packs ──
  { id: 'dm-1',  diamond: 11,   bonusDiamond: 0,   price: 4500,    isPopular: false, firstTopUpBonus: 0,   category: 'diamond' },
  { id: 'dm-2',  diamond: 22,   bonusDiamond: 0,   price: 8500,    isPopular: false, firstTopUpBonus: 0,   category: 'diamond' },
  { id: 'dm-3',  diamond: 56,   bonusDiamond: 0,   price: 20000,   isPopular: false, firstTopUpBonus: 0,   category: 'diamond' },
  { id: 'dm-4',  diamond: 86,   bonusDiamond: 6,   price: 30000,   isPopular: false, firstTopUpBonus: 10,  category: 'diamond' },
  // ── Mid Packs ──
  { id: 'dm-5',  diamond: 172,  bonusDiamond: 12,  price: 60000,   isPopular: false, firstTopUpBonus: 20,  category: 'diamond' },
  { id: 'dm-6',  diamond: 257,  bonusDiamond: 17,  price: 90000,   isPopular: false, firstTopUpBonus: 30,  category: 'diamond' },
  { id: 'dm-7',  diamond: 344,  bonusDiamond: 22,  price: 120000,  isPopular: true,  firstTopUpBonus: 40,  category: 'diamond' },
  { id: 'dm-8',  diamond: 429,  bonusDiamond: 22,  price: 150000,  isPopular: false, firstTopUpBonus: 50,  category: 'diamond' },
  // ── Large Packs ──
  { id: 'dm-9',  diamond: 514,  bonusDiamond: 34,  price: 180000,  isPopular: false, firstTopUpBonus: 50,  category: 'diamond' },
  { id: 'dm-10', diamond: 706,  bonusDiamond: 44,  price: 240000,  isPopular: true,  firstTopUpBonus: 70,  category: 'diamond' },
  { id: 'dm-11', diamond: 878,  bonusDiamond: 56,  price: 300000,  isPopular: false, firstTopUpBonus: 80,  category: 'diamond' },
  { id: 'dm-12', diamond: 1050, bonusDiamond: 68,  price: 360000,  isPopular: false, firstTopUpBonus: 100, category: 'diamond' },
  // ── Mega Packs ──
  { id: 'dm-13', diamond: 1412, bonusDiamond: 92,  price: 480000,  isPopular: false, firstTopUpBonus: 120, category: 'diamond' },
  { id: 'dm-14', diamond: 2195, bonusDiamond: 143, price: 750000,  isPopular: true,  firstTopUpBonus: 150, category: 'diamond' },
  { id: 'dm-15', diamond: 3688, bonusDiamond: 240, price: 1250000, isPopular: false, firstTopUpBonus: 200, category: 'diamond' },
  { id: 'dm-16', diamond: 5532, bonusDiamond: 360, price: 1875000, isPopular: false, firstTopUpBonus: 300, category: 'diamond' },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🎫 Top Up Passes (WDP & Twilight)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const TOPUP_PASSES: TopUpPass[] = [
  {
    id: 'wdp-1',
    name: 'Weekly Diamond Pass',
    shortName: 'WDP',
    price: 17000,
    description: 'Dapatkan 80 diamond langsung + 5 diamond per hari selama 7 hari. Total ±115 diamond dengan harga hemat!',
    immediateReward: '80 Diamond Langsung',
    dailyReward: '5 Diamond / Hari (7 Hari)',
    totalReward: '±115 Diamond',
    color: '#3B82F6',
    glowColor: 'rgba(59,130,246,0.3)',
    icon: '💙',
    badge: 'HEMAT',
  },
  {
    id: 'twilight-1',
    name: 'Twilight Pass',
    shortName: 'Twilight',
    price: 350000,
    description: 'Akses eksklusif dunia MLBB! Dapatkan skin langka, diamond, dan reward tier premium selama event berlangsung.',
    immediateReward: 'Akses Semua Misi Event',
    dailyReward: 'Reward Tier Eksklusif',
    totalReward: 'Skin Langka + Diamond + Emote',
    color: '#A855F7',
    glowColor: 'rgba(168,85,247,0.3)',
    icon: '🌙',
    badge: 'EXCLUSIVE',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 💬 Testimonials — Top Up Users
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const TESTIMONIALS = [
  {
    id: 'testi-1',
    name: 'Rizky Pratama',
    city: 'Jakarta',
    avatar: 'R',
    gradient: 'linear-gradient(135deg, #F5C518, #F59E0B)',
    rating: 5,
    comment: 'Langsung masuk kurang dari 2 menit! Udah 5x top up di sini, nggak pernah ada masalah. Diamond langsung nambah, recommended banget!',
    date: '2 hari lalu',
    pack: '706 Diamond',
  },
  {
    id: 'testi-2',
    name: 'Annisa Rahmawati',
    city: 'Surabaya',
    avatar: 'A',
    gradient: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
    rating: 5,
    comment: 'Beli WDP tiap minggu di sini, harga paling murah dan prosesnya instan. Ga perlu ribet ke minimarket lagi. Pokoknya auto sini!',
    date: '3 hari lalu',
    pack: 'Weekly Diamond Pass',
  },
  {
    id: 'testi-3',
    name: 'Dimas Arya',
    city: 'Bandung',
    avatar: 'D',
    gradient: 'linear-gradient(135deg, #22C55E, #4ADE80)',
    rating: 5,
    comment: 'Pertama kali top up online, kirain ribet. Ternyata gampang banget! Isi User ID, pilih paket, bayar QRIS, langsung dapat diamondnya.',
    date: '5 hari lalu',
    pack: '344 Diamond',
  },
  {
    id: 'testi-4',
    name: 'Sarah Kirana',
    city: 'Medan',
    avatar: 'S',
    gradient: 'linear-gradient(135deg, #A855F7, #C084FC)',
    rating: 5,
    comment: 'Top up Twilight Pass di sini harganya lebih murah dari toko lain. Dan yang paling penting, diamondnya langsung masuk ke akun, ga perlu tunggu lama.',
    date: '1 minggu lalu',
    pack: 'Twilight Pass',
  },
  {
    id: 'testi-5',
    name: 'Bayu Setiawan',
    city: 'Yogyakarta',
    avatar: 'B',
    gradient: 'linear-gradient(135deg, #F97316, #FB923C)',
    rating: 5,
    comment: 'CS-nya fast respon, aku sempet salah masukin ID tapi langsung dibantu. Diamondnya aman masuk ke akun yang bener. Trust banget!',
    date: '1 minggu lalu',
    pack: '1.050 Diamond',
  },
  {
    id: 'testi-6',
    name: 'Mega Putri',
    city: 'Semarang',
    avatar: 'M',
    gradient: 'linear-gradient(135deg, #EC4899, #F9A8D4)',
    rating: 5,
    comment: 'Beli 2.195 diamond buat gacha skin limited, masuk dalam 3 menit! Harga juga lebih hemat dibanding top up langsung. Bakal repeat order terus!',
    date: '2 minggu lalu',
    pack: '2.195 Diamond',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ❓ FAQ — Top Up Diamond
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Berapa lama diamond masuk setelah top up?',
    answer: 'Diamond akan masuk ke akun MLBB kamu dalam 1–5 menit setelah pembayaran dikonfirmasi sistem. Jika lebih dari 10 menit, silakan hubungi CS kami.',
  },
  {
    id: 'faq-2',
    question: 'Apakah top up di DiamondML aman dan legal?',
    answer: 'Ya, 100% aman dan legal. DiamondML menggunakan sistem top up resmi via Moonton API. Diamond yang kamu beli adalah diamond asli dan tidak melanggar ketentuan layanan MLBB.',
  },
  {
    id: 'faq-3',
    question: 'Bagaimana cara mencari User ID dan Server ID saya?',
    answer: 'Buka game MLBB → klik foto profil di pojok kiri atas → User ID terlihat di bawah nama akun (format: 123456789 (1234)). Angka dalam kurung adalah Server ID kamu.',
  },
  {
    id: 'faq-4',
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer: 'Kami menerima QRIS (semua e-wallet), DANA, GoPay, OVO, ShopeePay, dan Transfer Bank (BCA, BRI, BNI, Mandiri).',
  },
  {
    id: 'faq-5',
    question: 'Apa itu Weekly Diamond Pass (WDP) dan apakah worth it?',
    answer: 'Weekly Diamond Pass adalah paket berlangganan 7 hari seharga Rp 17.000. Kamu mendapat 80 diamond langsung + 5 diamond per hari selama 7 hari, total ±115 diamond. Sangat worth dibanding beli diamond biasa!',
  },
  {
    id: 'faq-6',
    question: 'Apa itu Twilight Pass dan apa bedanya dengan diamond biasa?',
    answer: 'Twilight Pass adalah pass event khusus yang memberi akses ke semua misi event dengan reward eksklusif berupa skin langka, diamond, dan emote. Tersedia hanya selama event berlangsung.',
  },
  {
    id: 'faq-7',
    question: 'Apa itu bonus First Top Up?',
    answer: 'Bonus First Top Up adalah diamond tambahan gratis untuk pengguna yang pertama kali melakukan top up di akun MLBB mereka. Bonus bervariasi sesuai nominal yang dibeli, ditambahkan otomatis oleh Moonton.',
  },
  {
    id: 'faq-8',
    question: 'Bagaimana jika diamond tidak masuk setelah pembayaran berhasil?',
    answer: 'Jika dalam 15 menit diamond belum masuk, hubungi CS kami via WhatsApp dengan menyertakan bukti pembayaran dan User ID. Kami akan menyelesaikan masalah dalam waktu maksimal 1x24 jam.',
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 💳 Payment Methods
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const PAYMENT_METHODS = [
  { value: 'qris',       label: 'QRIS',       icon: '📱', group: 'E-Wallet' },
  { value: 'dana',       label: 'DANA',       icon: '🔵', group: 'E-Wallet' },
  { value: 'gopay',      label: 'GoPay',      icon: '🟢', group: 'E-Wallet' },
  { value: 'ovo',        label: 'OVO',        icon: '🟣', group: 'E-Wallet' },
  { value: 'shopeepay',  label: 'ShopeePay',  icon: '🛍️', group: 'E-Wallet' },
  { value: 'bca',        label: 'BCA',        icon: '🏦', group: 'Virtual Account' },
  { value: 'bri',        label: 'BRI',        icon: '🏦', group: 'Virtual Account' },
  { value: 'bni',        label: 'BNI',        icon: '🏦', group: 'Virtual Account' },
  { value: 'mandiri',    label: 'Mandiri',    icon: '🏦', group: 'Virtual Account' },
];
