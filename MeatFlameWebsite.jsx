import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Phone, 
  MapPin, 
  Clock, 
  Menu as MenuIcon, 
  X, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Utensils, 
  Coffee, 
  Sparkles,
  Calendar,
  Users,
  ShieldCheck,
  Award
} from 'lucide-react';

// --- MENU DATA ---
const menuData = {
  Asados: [
    { name: "Pincho Combo", price: "$26.50", desc: "" },
    { name: "Fish On Fire", price: "$22.00", desc: "" },
    { name: "Pincho Mar y Tierra", price: "$27.50", desc: "" },
    { name: "Shrimp Kebab", price: "$18.00", desc: "Grilled shrimp skewers with homemade dressing" },
    { name: "Flame Ribs (Costillas)", price: "$19.99", desc: "Grilled pork ribs with sweet homemade pink sauce" },
    { name: "Pinchos", price: "$17.99", desc: "" },
    { name: "Pincho Familiar", price: "$57.99", desc: "4 choices: kebabs, shrimp, pork, chicken, beef" },
    { name: "New York Steak", price: "$30.90", desc: "" },
    { name: "Churrasco", price: "$28.00", desc: "" },
    { name: "Especial Bandeja Pinchos", price: "$36.00", desc: "1 pork + 1 chicken + 1 steak" },
    { name: "Alitas", price: "$16.99", desc: "Chicken wings grilled with homemade sauce" },
  ],
  Honduras: [
    { name: "Tajadas Con Carne Molida", price: "$16.99", desc: "Fried plantains topped with seasoned ground beef." },
    { name: "Bandeja Sampedrana", price: "$24.00", desc: "Traditional Honduran platter with a mix of meats and sides." },
    { name: "Pollo Con Tajadas", price: "$16.99", desc: "Crispy chicken served over fried plantains." },
    { name: "Taquitos Catrachos", price: "$16.99", desc: "4 crispy rolled tortillas filled with seasoned chicken." },
    { name: "Carne Asada Con Tajadas", price: "$19.00", desc: "Grilled steak served with fried plantains." },
    { name: "Enchiladas", price: "$16.99", desc: "Crispy tortillas topped with beef, vegetables, and sauce." },
    { name: "Zambos", price: "$16.99", desc: "Honduran-style savory specialty dish." },
  ],
  Grill_Burgers: [
    { name: "Ala Plancha Quesadillas", price: "$16.00", desc: "Served with fries + pink sauce" },
    { name: "Caramelo Burger", price: "$19.00", desc: "" },
    { name: "Papas Cargadas", price: "$17.00", desc: "" },
    { name: "Classic Burger", price: "$16.99", desc: "" },
    { name: "Burritos", price: "$16.00", desc: "" },
    { name: "Wraps", price: "$16.99", desc: "" },
    { name: "Cheese Tacos", price: "$16.99", desc: "" },
  ],
  Appetizers_Soups: [
    { name: "Onion Rings", price: "$12.00", desc: "Crispy golden-fried onion rings served hot." },
    { name: "Papas Carnal", price: "$13.00", desc: "Loaded seasoned fries with signature toppings." },
    { name: "Chicken Wings", price: "$13.00", desc: "Crispy wings tossed in your choice of sauce." },
    { name: "Zambos Con Carne", price: "$14.00", desc: "Crispy plantain chips topped with seasoned meat." },
    { name: "Sopa de Pollo", price: "$17.50", desc: "Traditional chicken soup served hot with rich broth." },
    { name: "Sopa de Res", price: "$19.00", desc: "Hearty beef soup with vegetables and authentic Honduran flavor." },
  ],
  Sides_Desserts: [
    { name: "Frijoles Enteros", price: "$7.00", desc: "Whole beans, traditional style." },
    { name: "Ensalada", price: "$8.00", desc: "Fresh mixed salad." },
    { name: "Tajadas", price: "$7.00", desc: "Fried green plantains (crispy slices)." },
    { name: "Maduros", price: "$8.00", desc: "Sweet ripe fried plantains." },
    { name: "Tostones", price: "$8.00", desc: "Twice-fried green plantains." },
    { name: "Arroz", price: "$6.00", desc: "Seasoned rice." },
    { name: "Homemade Ice Cream", price: "$8.50", desc: "Creamy homemade-style ice cream." },
  ],
  Drinks: [
    { name: "Agua", price: "$2.50" },
    { name: "Horchata", price: "$4.00" },
    { name: "Limonada", price: "$4.00" },
    { name: "Te", price: "$3.00" },
    { name: "Tamarindo", price: "$4.00" },
    { name: "Soda De Lata", price: "$3.00" },
    { name: "Botellas", price: "$4.00" },
    { name: "Coffee", price: "$3.00" },
  ]
};

// --- REVIEWS DATA ---
const reviews = [
  {
    name: "Juan Bonilla",
    role: "Local Guide",
    stars: 5,
    text: "Exceptional Food, Art, and Hospitality at Meat Flame. Truly a hidden gem in Dover. The food is absolutely amazing and offers something for everyone — from perfectly prepared meats to authentic Honduran cuisine rich in tradition. Alex, the owner, does an outstanding job and showcases his beautiful artwork throughout. Special thanks to Araceli for fantastic service!"
  },
  {
    name: "Cesar Ponce",
    role: "Verified Diner",
    stars: 5,
    text: "Everything was incredible. The food was delicious, fresh, and perfectly cooked. You can really taste the quality and care in every bite. The meats were flavorful, juicy, and grilled to perfection. The atmosphere was comfortable, welcoming, and perfect whether you're dining with family or friends."
  },
  {
    name: "Aura Jhoany",
    role: "Local Guide",
    stars: 5,
    text: "Amazing experience at MeatFlame Restaurant in Dover! The food was absolutely delicious, full of flavor and perfectly cooked. The attention to detail and the service were phenomenal — very friendly and attentive staff. Great prices for the quality you get."
  },
  {
    name: "Keimy Silva",
    role: "Regular Guest",
    stars: 5,
    text: "Great place and amazing food! The staff were friendly and attentive. I highly recommend!"
  }
];

export default function MeatFlameWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Asados");
  const [currentReview, setCurrentReview] = useState(0);

  // Form states
  const [reserveSuccess, setReserveSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReservationSubmit = (e) => {
    e.preventDefault();
    setReserveSuccess(true);
    setTimeout(() => setReserveSuccess(false), 5000);
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="bg-[#0b0b0c] text-neutral-100 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* --- STICKY NAVBAR --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0d0d0f]/95 backdrop-blur-md py-4 border-b border-neutral-800 shadow-xl' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <Flame className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            <span className="text-xl font-bold tracking-widest uppercase bg-gradient-to-r from-white via-neutral-200 to-orange-400 bg-clip-text text-transparent">
              MeatFlame
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider uppercase">
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
            <a href="#menu" className="hover:text-orange-500 transition-colors">Menu</a>
            <a href="#testimonials" className="hover:text-orange-500 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
            <a href="#reserve" className="bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white px-5 py-2.5 rounded-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-orange-900/20">
              Book Table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-neutral-400 hover:text-white">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0d0d0f] border-b border-neutral-800 py-6 px-4 space-y-4 shadow-2xl flex flex-col items-center">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg tracking-wider uppercase hover:text-orange-400">About</a>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="text-lg tracking-wider uppercase hover:text-orange-400">Menu</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-lg tracking-wider uppercase hover:text-orange-400">Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg tracking-wider uppercase hover:text-orange-400">Contact</a>
            <a href="#reserve" onClick={() => setMobileMenuOpen(false)} className="w-full text-center bg-orange-600 text-white py-3 rounded-sm font-medium tracking-widest uppercase">
              Book Table
            </a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay Layer */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/40 via-[#0b0b0c]/90 to-[#0b0b0c] z-10" />
        
        {/* Fallback texture backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105 filter brightness-50"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920')` }}
        />

        <div className="relative z-20 text-center max-w-4xl mx-auto px-4 flex flex-col items-center">
          <div className="flex items-center gap-2 px-3 py-1 bg-neutral-900/80 border border-neutral-800 rounded-full mb-6 backdrop-blur-sm animate-pulse">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-semibold tracking-widest uppercase text-neutral-300">Premium Flame-Grilled Experience</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black tracking-tight text-white mb-6 uppercase">
            MEAT<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400">FLAME</span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-2xl font-light leading-relaxed">
            Where masterly grilled premium meats meet the deep, authentic flavors of rich Honduran culinary traditions. Managed with artistic passion by Alex.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
            <a href="#menu" className="w-full sm:w-auto text-center bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-medium tracking-widest uppercase px-8 py-4 rounded-sm transition-all duration-300 shadow-xl shadow-orange-950/40">
              Explore Menu
            </a>
            <a href="#reserve" className="w-full sm:w-auto text-center bg-neutral-900/80 hover:bg-neutral-800 text-white border border-neutral-700 font-medium tracking-widest uppercase px-8 py-4 rounded-sm transition-all duration-300 backdrop-blur-sm">
              Reservation
            </a>
          </div>
        </div>

        {/* Quick info footer on Hero */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-[#0b0b0c] to-transparent py-6 hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-8 text-center text-sm text-neutral-400">
            <div className="flex items-center justify-center gap-3"><MapPin className="text-orange-500 w-5 h-5"/> 24 Bassett Hwy, Dover, NJ</div>
            <div className="flex items-center justify-center gap-3"><Clock className="text-orange-500 w-5 h-5"/> Mon-Fri: 11AM-10PM | Sat: 11AM-11PM</div>
            <div className="flex items-center justify-center gap-3"><Phone className="text-orange-500 w-5 h-5"/> +1 (973) 441-9353</div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 relative border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block">The MeatFlame Legacy</span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
                A Fusion of Fire, Culture & Creative Art
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                At MeatFlame, dining is more than just food; it's a dynamic experience carefully orchestrated by our owner, **Alex**. His creative spirit shines beautifully throughout our spaces, featuring stunning custom art pieces and vibrant paintings that dress the walls, mirroring the rich flavor profile of our dishes.
              </p>
              <p className="text-neutral-400 leading-relaxed">
                Whether you crave perfectly marbleized premium cut New York Steaks, savory sizzled Asados, or iconic traditional Honduran specialties like our *Bandeja Sampedrana* and *Pollo Con Tajadas*, every single item is handled with premier craftsmanship and utmost care.
              </p>
              
              {/* Highlight Perks Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded">
                  <ShieldCheck className="w-6 h-6 text-orange-500 mb-2" />
                  <h4 className="text-white font-bold text-sm uppercase">Flawless Service</h4>
                  <p className="text-neutral-500 text-xs">Led by Araceli's world-class hospitality team.</p>
                </div>
                <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded">
                  <Award className="w-6 h-6 text-orange-500 mb-2" />
                  <h4 className="text-white font-bold text-sm uppercase">Authentic Taste</h4>
                  <p className="text-neutral-500 text-xs">Fresh, pristine quality ingredients every day.</p>
                </div>
              </div>
            </div>

            {/* Visual Collage Grid Alternative */}
            <div className="grid grid-cols-12 gap-4 h-[500px]">
              <div className="col-span-8 relative rounded-lg overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-orange-950/20 z-10 group-hover:bg-transparent transition-all duration-300" />
                <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" alt="Kitchen Prep" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="col-span-4 grid grid-rows-2 gap-4">
                <div className="rounded-lg overflow-hidden relative group shadow-xl">
                  <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=500" alt="Tacos" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="rounded-lg overflow-hidden relative group bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-6 flex flex-col justify-center items-center text-center">
                  <span className="text-3xl font-black text-orange-500">100%</span>
                  <span className="text-neutral-300 text-xs font-bold tracking-wider uppercase mt-1">Dine-in / Catering</span>
                  <span className="text-neutral-500 text-[10px] mt-2">Free Local Street Parking Available</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- MENU SECTION --- */}
      <section id="menu" className="py-24 bg-[#0d0d0f] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block mb-2">Our Culinary Creations</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">The MeatFlame Menu</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-4" />
          </div>

          {/* Dynamic Tab Toggles */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {[
              { id: 'Asados', label: 'Asados & Steaks' },
              { id: 'Honduras', label: '🇭🇳 Honduras Specials' },
              { id: 'Grill_Burgers', label: 'Plancha & Burgers' },
              { id: 'Appetizers_Soups', label: 'Appetizers & Soups' },
              { id: 'Sides_Desserts', label: 'Sides & Postres' },
              { id: 'Drinks', label: 'Beverages' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-xs font-bold tracking-widest uppercase border transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white border-transparent shadow-lg shadow-orange-950/50'
                    : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Interactive Menu Grid items layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 min-h-[400px]">
            {menuData[activeTab].map((item, index) => (
              <div 
                key={index} 
                className="group p-4 rounded bg-neutral-900/30 hover:bg-neutral-900/80 border border-transparent hover:border-neutral-800/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-bold text-neutral-100 group-hover:text-orange-400 transition-colors duration-200 uppercase tracking-wide">
                    {item.name}
                  </h3>
                  <div className="flex-1 border-b border-dashed border-neutral-800 mx-2 group-hover:border-neutral-700" />
                  <span className="text-lg font-mono font-bold text-amber-400">
                    {item.price}
                  </span>
                </div>
                {item.desc && (
                  <p className="text-xs text-neutral-400 mt-2 font-light leading-relaxed group-hover:text-neutral-300">
                    {item.desc}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-xs text-neutral-500 italic">
              * Inform your server of any dietary allergies before placing your order. Prices are subject to change.
            </p>
          </div>

        </div>
      </section>

      {/* --- GALLERY HIGHLIGHTS --- */}
      <section className="py-20 bg-[#0b0b0c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center mb-10">
          <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block">Visual Feast</span>
          <h2 className="text-2xl md:text-4xl font-bold uppercase text-white mt-2">Inside MeatFlame</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 px-2">
          {[
            "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=500",
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=500"
          ].map((url, idx) => (
            <div key={idx} className="relative h-64 overflow-hidden group bg-neutral-900">
              <img src={url} alt="Gallery item" className="w-full h-full object-cover transition-transform duration-700 scale-100 group-hover:scale-110 filter brightness-90 group-hover:brightness-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-400">MeatFlame Kitchen</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section id="testimonials" className="py-24 bg-[#0d0d0f] relative border-t border-b border-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block mb-2">Google Guest Reviews</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase">What Diners Say</h2>
          </div>

          <div className="relative bg-neutral-900/40 border border-neutral-800 p-8 md:p-12 rounded-lg shadow-2xl backdrop-blur-sm min-h-[280px] flex flex-col justify-between">
            <div>
              {/* Star Gen */}
              <div className="flex gap-1 mb-6 text-amber-500">
                {[...Array(reviews[currentReview].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-neutral-200 text-base md:text-lg italic leading-relaxed font-light mb-6">
                "{reviews[currentReview].text}"
              </p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-800">
              <div>
                <h4 className="text-white font-bold tracking-wide uppercase text-sm">{reviews[currentReview].name}</h4>
                <p className="text-orange-500 text-xs tracking-wider">{reviews[currentReview].role}</p>
              </div>

              {/* Slider Control Arrows */}
              <div className="flex gap-2">
                <button onClick={prevReview} className="p-2 border border-neutral-800 hover:border-neutral-700 bg-neutral-900 text-neutral-400 hover:text-white transition rounded">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={nextReview} className="p-2 border border-neutral-800 hover:border-neutral-700 bg-neutral-900 text-neutral-400 hover:text-white transition rounded">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- RESERVATION FORM --- */}
      <section id="reserve" className="py-24 relative bg-[#0b0b0c]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block mb-2">Secure Your Table</span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">Make A Reservation</h2>
            <p className="text-neutral-400 text-xs mt-2 uppercase tracking-widest">Experience Alex's signature dishes live</p>
          </div>

          <div className="bg-[#0d0d0f] border border-neutral-800 p-8 md:p-12 rounded-sm shadow-2xl">
            {reserveSuccess ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full flex items-center justify-center mx-auto text-2xl font-bold animate-bounce">✓</div>
                <h3 className="text-xl font-bold text-white uppercase">Reservation Request Sent!</h3>
                <p className="text-neutral-400 text-sm max-w-sm mx-auto">We are reviewing your submission. Our host team will message or call you shortly to confirm availability.</p>
              </div>
            ) : (
              <form onSubmit={handleReservationSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Full Name</label>
                    <input type="text" required className="w-full bg-neutral-900 border border-neutral-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition" placeholder="John Doe" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Phone Number</label>
                    <input type="tel" required className="w-full bg-neutral-900 border border-neutral-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition" placeholder="(973) 441-9353" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Guests Count</label>
                    <div className="relative">
                      <select className="w-full bg-neutral-900 border border-neutral-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition appearance-none">
                        <option>2 People</option>
                        <option>3 People</option>
                        <option>4 People</option>
                        <option>5+ People (Catering/Large group)</option>
                      </select>
                      <Users className="w-4 h-4 text-neutral-500 absolute right-4 top-3.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Date & Preferred Time</label>
                    <div className="relative">
                      <input type="text" required className="w-full bg-neutral-900 border border-neutral-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition" placeholder="e.g. Saturday at 7:00 PM" />
                      <Calendar className="w-4 h-4 text-neutral-500 absolute right-4 top-3.5 pointer-events-none" />
                    </div>
                  </div>

                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">Special Notes / Dietary Requirements</label>
                  <textarea rows="3" className="w-full bg-neutral-900 border border-neutral-800 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition" placeholder="Let us know if you have any preferences or are celebrating an anniversary!"></textarea>
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold tracking-widest uppercase py-4 rounded-sm transition duration-300 shadow-xl shadow-orange-950/40">
                  Book A Premium Table
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* --- CONTACT & MAP SECTION --- */}
      <section id="contact" className="py-24 bg-[#0d0d0f] border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Contact Details Column */}
            <div className="space-y-8">
              <div>
                <span className="text-xs font-bold tracking-widest text-orange-500 uppercase block mb-2">Locate & Visit Us</span>
                <h2 className="text-3xl md:text-4xl font-black text-white uppercase">Get In Touch</h2>
              </div>

              <div className="space-y-6">
                
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-orange-500 rounded">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-1">Our Location</h4>
                    <p className="text-neutral-400 text-sm">24 Bassett Hwy, Dover, NJ 07801, United States</p>
                    <a href="https://maps.app.goo.gl/onKtVRsqB36jzEy47" target="_blank" rel="noreferrer" className="text-xs text-orange-400 hover:underline inline-block mt-1">Get Directions on Google Maps ↗</a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-orange-500 rounded">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-1">Operating Hours</h4>
                    <p className="text-neutral-400 text-sm">All days: 11:00 AM – 10:00 PM</p>
                    <p className="text-orange-400 text-sm font-semibold">Saturday: 11:00 AM – 11:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-orange-500 rounded">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-1">Phone Line</h4>
                    <p className="text-neutral-400 text-sm">+1 (973) 441-9353</p>
                    <p className="text-neutral-500 text-xs mt-0.5">Call ahead for fast takeout or custom catering service arrangements.</p>
                  </div>
                </div>

              </div>

              {/* Quick Feature Flags */}
              <div className="pt-4 border-t border-neutral-800 flex flex-wrap gap-2">
                {["Dine-in", "Takeout", "No-contact Delivery", "Comfort Food", "Free Street Parking", "Wheelchair Accessible"].map((tag, idx) => (
                  <span key={idx} className="bg-neutral-900 border border-neutral-800 text-neutral-400 text-[11px] px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Embedded Responsive Google Map Container */}
            <div className="w-full h-[400px] lg:h-[450px] bg-neutral-900 border border-neutral-800 rounded-sm overflow-hidden shadow-2xl relative">
              <iframe 
                title="MeatFlame Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s0x89c3a33994ab6683%3A0x6b107e33e4b3e85!2s24%20Bassett%20Hwy%2C%20Dover%2C%20NJ%2007801!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus" 
                className="w-full h-full border-0 absolute inset-0 filter invert-[90%] hue-rotate-180 contrast-[100%] brightness-[90%]"
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER LAYOUT --- */}
      <footer className="bg-[#09090a] py-12 border-t border-neutral-900 text-center text-neutral-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2 text-white font-bold tracking-widest uppercase">
            <Flame className="w-5 h-5 text-orange-500" /> MEATFLAME
          </div>
          <p>© {new Date().getFullYear()} MeatFlame Restaurant. All Rights Reserved. Masterly Crafted with Passion.</p>
          <p className="text-neutral-600">24 Bassett Hwy, Dover, NJ 07801 | +1 (973) 441-9353</p>
        </div>
      </footer>

    </div>
  );
}