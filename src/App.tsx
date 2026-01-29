import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Instagram, 
  Star, 
  Utensils, 
  Info,
  ArrowRight,
  Menu as MenuIcon,
  X,
  ChevronDown,
  ChefHat,
  Heart
} from 'lucide-react';

// --- Types & Data ---

const CATEGORIES = ["Kukus", "Goreng", "Menu Berat", "Minuman & Snack"];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Hakau Udang",
    desc: "Kulit transparan lembut dengan isian udang besar yang utuh dan segar.",
    price: "Rp 24.000",
    category: "Kukus",
    image: "data:image/jpeg;base64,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",
    popular: true
  },
  {
    id: 2,
    name: "Siu Mai 9 Ayam",
    desc: "Siomay ayam signature padat daging dengan rasa otentik Hongkong.",
    price: "Rp 22.000",
    category: "Kukus",
    image: "https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/90242592-1910-4be4-acaa-c3d9477c698b_menu-item-image_1637038607947.jpg",
    popular: true
  },
  {
    id: 3,
    name: "Bakpao Telur Asin",
    desc: "Bakpao hitam ikonik dengan isian custard telur asin yang lumer.",
    price: "Rp 23.000",
    category: "Kukus",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 9,
    name: "Angsio Ceker",
    desc: "Ceker ayam lembut dengan saus merah gurih manis rempah.",
    price: "Rp 21.000",
    category: "Kukus",
    image: "https://media.karousell.com/media/photos/products/2021/8/22/ceker_angsio_homemade_1629612805_c100a4b7_progressive.jpg"
  },
  {
    id: 4,
    name: "Lumpia Kulit Tahu",
    desc: "Favorit! Renyah di luar, lembut dan juicy di dalam.",
    price: "Rp 25.000",
    category: "Goreng",
    image: "https://asset.kompas.com/crops/kNk3GX7JmHrXWh6sWUNrYNU1zqQ=/48x45:928x632/1200x800/data/photo/2023/01/16/63c4db9a4a729.jpg",
    popular: true
  },
  {
    id: 10,
    name: "Pangsit Udang Goreng",
    desc: "Pangsit renyah dengan isian udang cincang padat.",
    price: "Rp 24.000",
    category: "Goreng",
    image: "https://awsimages.detik.net.id/community/media/visual/2022/01/24/resep-pangsit-udang-goreng_43.jpeg?w=1200"
  },
  {
    id: 5,
    name: "Cheong Fun Udang",
    desc: "Rice noodle roll halus disiram kecap asin spesial.",
    price: "Rp 28.000",
    category: "Menu Berat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEKyiDGawKgbKNPO6XDZEwwDr_xYCtjrGjqA&s"
  },
  {
    id: 6,
    name: "Bubur Ayam Pitan",
    desc: "Bubur tekstur sutra khas Canton dengan telur pitan.",
    price: "Rp 28.000",
    category: "Menu Berat",
    image: "https://www.finnafood.com/blog/wp-content/uploads/2024/03/telur-pitan.jpg"
  },
  {
    id: 11,
    name: "Bakmie Ayam Cincang",
    desc: "Mie lurus kenyal dengan topping ayam cincang gurih.",
    price: "Rp 32.000",
    category: "Menu Berat",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    name: "Es Cincau Singapore",
    desc: "Penyegar dahaga klasik dengan rasa manis yang pas.",
    price: "Rp 20.000",
    category: "Minuman & Snack",
    image: "https://cnc-magazine.oramiland.com/parenting/images/es-cincau.width-800.format-webp.webp"
  },
  {
    id: 8,
    name: "Roti Kukus Moka",
    desc: "Roti super lembut dengan selai moka spesial.",
    price: "Rp 20.000",
    category: "Minuman & Snack",
    image: "https://cdn.grid.id/crop/0x0:0x0/x/photo/2021/04/02/bolu-kukus-moka-aroma-rempahjpg-20210402114436.jpg"
  },
];

const FAQS = [
  {
    q: "Apakah makanan di sini Halal?",
    a: "Ya, 100% Halal. Kami tidak menggunakan daging babi (No Pork) dan tidak menggunakan lemak babi (No Lard) dalam seluruh proses penyajian kami."
  },
  {
    q: "Bagaimana sistem antreannya?",
    a: "Karena tingginya antusiasme, kami menerapkan sistem 'First Come First Served'. Anda mungkin perlu mengambil nomor antrean di mesin kiosk saat tiba, terutama saat Weekend di mana waktu tunggu bisa mencapai 30-45 menit."
  },
  {
    q: "Apakah ramah anak (Kid Friendly)?",
    a: "Tentu! Kami menyediakan high chair (kursi bayi). Namun, karena suasana sering ramai, kami sarankan untuk menjaga si kecil tetap dalam pengawasan."
  },
  {
    q: "Metode pembayaran apa yang tersedia?",
    a: "Kami menerima pembayaran tunai dan non-tunai (Cashless) seperti Kartu Debit, Kartu Kredit, QRIS, dan E-Wallet."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`font-bold text-2xl tracking-tighter transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
          9AYAM<span className="text-orange-500">.</span>
        </a>
        
        {/* Desktop Menu */}
        <div className={`hidden md:flex space-x-8 font-medium text-sm tracking-wide ${isScrolled ? 'text-gray-600' : 'text-white/90'}`}>
          <a href="#about" className="hover:text-orange-500 transition-colors">TENTANG</a>
          <a href="#menu" className="hover:text-orange-500 transition-colors">MENU</a>
          <a href="#gallery" className="hover:text-orange-500 transition-colors">GALERI</a>
          <a href="#faq" className="hover:text-orange-500 transition-colors">FAQ</a>
          <a href="#location" className="hover:text-orange-500 transition-colors">LOKASI</a>
        </div>

        <button 
          onClick={() => window.open('https://maps.app.goo.gl/3XgKzXjT4jX4jX4j7', '_blank')} // Ganti dengan link real
          className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg ${isScrolled ? 'bg-gray-900 text-white hover:bg-orange-600' : 'bg-white text-gray-900 hover:bg-gray-100'}`}
        >
          <MapPin size={16} />
          Visit Us
        </button>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`md:hidden ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed inset-0 bg-white z-40 flex flex-col justify-center items-center"
          >
            <div className="flex flex-col space-y-6 text-center font-bold text-2xl text-gray-900">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Tentang</a>
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
              <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>Galeri</a>
              <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
              <a href="#location" onClick={() => setIsMobileMenuOpen(false)}>Lokasi</a>
              <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6 text-gray-500">
                <X size={32} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]); // Parallax effect
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Parallax Background Image */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=2070" 
          alt="Dimsum Ambience" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white mt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex justify-center mb-6">
             <span className="flex items-center gap-2 px-4 py-1.5 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest bg-white/5 backdrop-blur-md">
                <Star size={12} className="text-orange-500 fill-orange-500" /> 
                Bandung's Most Viral Dimsum
             </span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter leading-none">
            Dimsum <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Sembilan Ayam</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Menghadirkan cita rasa otentik Hongkong di tengah kota Bandung. Halal, segar, dan dibuat dengan penuh dedikasi.
          </p>
          
          <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
            <button 
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth'})}
              className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold transition-all transform hover:scale-105 hover:shadow-orange-500/25 hover:shadow-xl flex items-center gap-2"
            >
              Jelajahi Menu <ArrowRight size={18} />
            </button>
            <a 
               href="#location"
               className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur text-white rounded-full font-bold transition-all flex items-center gap-2"
            >
              Lihat Lokasi
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <ChefHat className="text-orange-600" size={32} />, title: "Authentic Recipe", desc: "Resep asli bergaya Hongkong yang disesuaikan dengan lidah lokal." },
    { icon: <Star className="text-orange-600" size={32} />, title: "Premium & Halal", desc: "Bahan segar pilihan, 100% No Pork No Lard, aman untuk semua." },
    { icon: <Clock className="text-orange-600" size={32} />, title: "Freshly Steamed", desc: "Dikukus dadakan saat dipesan (Made to Order) agar tetap hangat & juicy." },
    { icon: <Utensils className="text-orange-600" size={32} />, title: "Modern Ambience", desc: "Interior putih bersih, luas, dan nyaman untuk kumpul keluarga." },
  ];

  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-orange-600 uppercase tracking-widest mb-2">Kenapa Kami?</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Lebih Dari Sekadar Dimsum</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-100 group"
            >
              <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  // Menggunakan Layout Bento Grid untuk kesan modern
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
           <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">The Ambience</h2>
              <p className="text-gray-500 max-w-md">Nikmati suasana makan yang bersih, terang, dan modern dengan konsep industrial minimalis.</p>
           </div>
           <div className="hidden md:block text-right">
              <p className="text-3xl font-bold text-orange-600">4.5<span className="text-gray-400 text-lg">/5</span></p>
              <div className="flex text-yellow-400 text-sm">★★★★★</div>
              <p className="text-xs text-gray-400">Google Reviews</p>
           </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
          <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-2xl">
             <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepw2DD-BSQN7C49R1yppWGqsN13z9Gf8sQQpunZUFyi4QT3AulXb4oJxeucINA6uEQ8C1sKJoRhfBuU3afMT3gIgkSQwDi1VDVJxKJUw6IwOuAU0Xj4CVvhQBmLKrALs2__hjR4xLo4pfo=s680-w680-h510-rw" alt="Interior Utama" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
          </div>
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-2xl">
             <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweof5xtA78y4gT6INpzN-1jhVV1bf9UIrgwYkiMLVmg9EnZJgq3x2I_vUL1bqCqdxUtVmOYRjJObbDQFrpTs7LXUnD7uzRGTkdf4J06vxyUsnKp2a7QK_xlFIkLUWZKwR9J8qvHaUukfjLto=s680-w680-h510-rw" alt="Detail Makanan" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
          </div>
          <div className="col-span-1 row-span-1 relative group overflow-hidden rounded-2xl">
             <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweof5xtA78y4gT6INpzN-1jhVV1bf9UIrgwYkiMLVmg9EnZJgq3x2I_vUL1bqCqdxUtVmOYRjJObbDQFrpTs7LXUnD7uzRGTkdf4J06vxyUsnKp2a7QK_xlFIkLUWZKwR9J8qvHaUukfjLto=s680-w680-h510-rw" alt="Suasana Ramai" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
          </div>
          <div className="col-span-2 row-span-1 relative group overflow-hidden rounded-2xl">
             <img src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweolHIoLf3lIjy_OmheQqF_Y3-OU6UMDxfWKJrz-VCpcaPlylfrEHHEZphxGC3k5z3LLKdDFlnik2ccZnlCsVqJqZGVE7yJJHIyHTWiduiPyfkgQ6eJWXhKAIDK2RA0B1tpGBMQq=s680-w680-h510-rw" alt="Kitchen Action" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
          </div>
        </div>
      </div>
    </section>
  )
}

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("Kukus");
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-stone-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-600 font-bold tracking-widest uppercase text-xs mb-2 block">Taste The Best</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Signature Menu</h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Pilihan menu terbaik yang telah dikurasi. Dari kukusan hangat hingga gorengan renyah, temukan favoritmu di sini.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-gray-900 text-white shadow-xl scale-105' 
                  : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-orange-100 flex flex-col h-full"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {item.popular && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-lg">
                      Best Seller
                    </div>
                  )}
                  
                  <div className="absolute bottom-4 right-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
                     <button className="bg-white text-gray-900 p-2 rounded-full shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
                        <ArrowRight size={18} />
                     </button>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                     <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{item.name}</h3>
                     <span className="text-orange-600 font-bold text-sm whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-grow">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center">
           <p className="text-gray-400 text-sm">Harga dapat berubah sewaktu-waktu. Belum termasuk pajak.</p>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Pertanyaan Umum (FAQ)</h2>
          <p className="text-gray-500 mt-2">Hal-hal yang sering ditanyakan pelanggan sebelum berkunjung.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden bg-stone-50">
              <button 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 text-left font-bold text-gray-900 hover:text-orange-600 transition-colors"
              >
                {faq.q}
                <ChevronDown 
                  className={`transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100/50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Testimonial = () => {
  return (
    <section className="py-24 bg-orange-600 text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block p-4 bg-white/10 rounded-full mb-8 backdrop-blur-sm">
           <Heart className="w-8 h-8 text-white fill-white" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-serif font-medium leading-tight max-w-4xl mx-auto mb-10 tracking-tight">
          "Dimsum Sembilan Ayam ini emang enak-enak makanannya. <span className="text-yellow-300 italic">Lumpia kulit tahu</span>-nya juara, bubur telur ayamnya lembut banget. Harganya pun masih sangat terjangkau."
        </h2>
        
        <div className="flex flex-col items-center gap-2">
          <div className="font-bold text-xl tracking-wide">HAPPY CUSTOMER</div>
          <div className="text-white/70 text-sm uppercase tracking-widest">Verified Google Review</div>
        </div>
      </div>
    </section>
  );
};

const LocationInfo = () => {
  return (
    <section id="location" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-stretch">
          
          {/* Info Details */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Kunjungi Kami</h2>
            
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-orange-600 shrink-0 h-fit border border-gray-100"><MapPin size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Lokasi</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Jl. Pasir Kaliki No.170, Pasir Kaliki,<br/> 
                    Kec. Cicendo, Kota Bandung, Jawa Barat 40173
                  </p>
                </div>
              </div>
              
              <div className="flex gap-5">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-orange-600 shrink-0 h-fit border border-gray-100"><Clock size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Jam Operasional</h4>
                  <p className="text-gray-600">Buka Setiap Hari</p>
                  <p className="text-gray-900 font-medium">07.00 – 22.00 WIB</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="p-4 bg-white rounded-2xl shadow-sm text-orange-600 shrink-0 h-fit border border-gray-100"><Info size={24} /></div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Catatan Penting</h4>
                  <ul className="text-gray-600 text-sm space-y-2 mt-2 list-disc ml-4">
                    <li>Waktu tunggu makanan sekitar 10-20 menit (Freshly Steamed).</li>
                    <li>Sangat ramai saat Weekend (Sabtu-Minggu).</li>
                    <li>Tersedia area parkir namun terbatas saat jam sibuk.</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-10 flex gap-4">
               <a 
                 href="https://goo.gl/maps/xyz" 
                 target="_blank" 
                 rel="noreferrer"
                 className="px-6 py-3 bg-gray-900 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors flex items-center gap-2"
               >
                 Buka Google Maps
               </a>
            </div>
          </div>

          {/* Map Visual - FIXED PINPOINT */}
          <div className="h-[500px] w-full bg-gray-200 rounded-3xl overflow-hidden relative shadow-2xl border-4 border-white">
            {/* Menggunakan Google Maps Embed API dengan Query spesifik Dimsum Sembilan Ayam */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.838933352726!2d107.59795637574316!3d-6.909841667623956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e61298455555%3A0x6396001000000000!2sDimsum%20Sembilan%20Ayam!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Dimsum Sembilan Ayam"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-10 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
           <div className="md:w-1/3">
              <h3 className="text-3xl font-bold tracking-tighter mb-6">9AYAM<span className="text-orange-500">.</span></h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                 Destinasi kuliner dimsum halal di Bandung dengan cita rasa otentik Hongkong. Kami menyajikan kehangatan dalam setiap kukusan bambu.
              </p>
              <div className="flex gap-4">
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors"><Instagram size={18}/></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors"><Phone size={18}/></a>
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors"><MapPin size={18}/></a>
              </div>
           </div>
           
           <div className="grid grid-cols-2 gap-8 md:w-1/3">
              <div>
                 <h4 className="font-bold text-lg mb-4 text-white">Navigasi</h4>
                 <ul className="space-y-2 text-gray-400">
                    <li><a href="#about" className="hover:text-orange-500 transition-colors">Tentang</a></li>
                    <li><a href="#menu" className="hover:text-orange-500 transition-colors">Menu Favorit</a></li>
                    <li><a href="#gallery" className="hover:text-orange-500 transition-colors">Galeri Foto</a></li>
                    <li><a href="#location" className="hover:text-orange-500 transition-colors">Lokasi</a></li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-bold text-lg mb-4 text-white">Legal</h4>
                 <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-orange-500 transition-colors">Karir</a></li>
                 </ul>
              </div>
           </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Dimsum Sembilan Ayam. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with passion in Bandung.</p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="font-sans antialiased bg-stone-50 selection:bg-orange-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <Gallery />
      <MenuSection />
      <FAQSection />
      <Testimonial />
      <LocationInfo />
      <Footer />
    </div>
  );
}

export default App;