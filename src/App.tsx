import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  ChevronRight, 
  Star, 
  Clock, 
  Truck, 
  Utensils, 
  Smartphone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Search,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  History,
  CheckCircle2
} from 'lucide-react';
import { MenuItem, CartItem, Deal, Order, PaymentInfo } from './types';
import { MENU_ITEMS, DEALS, REVIEWS } from './constants';

// --- Components ---

const Navbar = ({ cartCount, onOpenCart, onNavigate }: { cartCount: number, onOpenCart: () => void, onNavigate: (page: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
          <span className={`text-2xl font-black tracking-tighter uppercase ${isScrolled ? 'text-brand-red' : 'text-white'}`}>
            Crispy<span className={isScrolled ? 'text-brand-black' : 'text-brand-red'}>Crunch</span>
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {['Menu', 'Deals', 'About', 'Contact', 'Orders'].map((item) => (
            <button
              key={item}
              onClick={() => onNavigate(item.toLowerCase().replace(' ', ''))}
              className={`font-bold uppercase tracking-wide text-sm hover:text-brand-red transition-colors ${isScrolled ? 'text-brand-black' : 'text-white drop-shadow-md'}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenCart}
            className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'bg-brand-gray text-brand-black hover:bg-gray-200' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => onNavigate('menu')}
            className="hidden sm:block btn-primary py-2 px-6 text-sm"
          >
            Order Now
          </button>

          <button 
            className={`md:hidden p-2 ${isScrolled ? 'text-brand-black' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {['Menu', 'Deals', 'About', 'Contact', 'Orders'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    onNavigate(item.toLowerCase().replace(' ', ''));
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-4 text-base font-bold text-brand-black uppercase tracking-wide hover:bg-brand-gray"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => {
                  onNavigate('menu');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full btn-primary mt-4"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface FoodCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  onDetail: (item: MenuItem) => void;
  key?: string;
}

const FoodCard = ({ item, onAddToCart, onDetail }: FoodCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg group border border-gray-100"
    >
      <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => onDetail(item)}>
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {item.isBestSeller && (
          <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
            Best Seller
          </span>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-white text-brand-black p-3 rounded-full shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
            <Plus size={20} />
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight cursor-pointer hover:text-brand-red transition-colors" onClick={() => onDetail(item)}>
            {item.name}
          </h3>
          <span className="font-black text-brand-red text-xl">${item.price}</span>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
        <button 
          onClick={() => onAddToCart(item)}
          className="w-full py-3 rounded-xl border-2 border-brand-red text-brand-red font-bold uppercase text-xs tracking-widest hover:bg-brand-red hover:text-white transition-all active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onCheckout
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: CartItem[],
  onUpdateQuantity: (id: string, delta: number) => void,
  onRemove: (id: string) => void,
  onCheckout: () => void
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-black uppercase tracking-tight">Your Order</h2>
              <button onClick={onClose} className="p-2 hover:bg-brand-gray rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-brand-gray rounded-full flex items-center justify-center text-gray-400">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="text-gray-500 font-medium">Your cart is empty</p>
                  <button onClick={onClose} className="btn-primary">Start Ordering</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex space-x-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm uppercase">{item.name}</h4>
                        <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-brand-red">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-brand-red font-black text-sm mt-1">${item.price}</p>
                      <div className="flex items-center space-x-3 mt-3">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-gray"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-bold text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-gray"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-brand-gray border-t space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Delivery Fee</span>
                    <span className="font-bold">${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg pt-2 border-t border-gray-200">
                    <span className="font-black uppercase">Total</span>
                    <span className="font-black text-brand-red">${total.toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full btn-primary py-4 text-lg"
                >
                  Checkout Now
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CountdownTimer = ({ expiryDate }: { expiryDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(expiryDate).getTime() - new Date().getTime();
      if (difference <= 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [expiryDate]);

  return (
    <div className="flex space-x-2">
      {[
        { label: 'H', value: timeLeft.hours },
        { label: 'M', value: timeLeft.minutes },
        { label: 'S', value: timeLeft.seconds }
      ].map((unit, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-brand-red text-white font-black text-lg w-10 h-10 flex items-center justify-center rounded-lg shadow-inner">
            {unit.value.toString().padStart(2, '0')}
          </div>
          <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{unit.label}</span>
        </div>
      ))}
    </div>
  );
};

const ExitIntentPopup = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <div className="md:w-1/2 h-48 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80" 
                alt="Discount" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-brand-black">
                <X size={24} />
              </button>
              <h2 className="text-3xl font-black text-brand-red leading-none mb-2">WAIT!</h2>
              <p className="text-brand-black font-bold text-xl mb-4 uppercase tracking-tight">Get 20% OFF your first order!</p>
              <p className="text-gray-500 text-sm mb-6">Don't leave hungry. Use code <span className="font-black text-brand-black">CRUNCH20</span> at checkout.</p>
              <button onClick={onClose} className="btn-primary w-full">Claim Discount</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CheckoutModal = ({ 
  isOpen, 
  onClose, 
  total, 
  onComplete 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  total: number,
  onComplete: (payment: PaymentInfo) => void
}) => {
  const [step, setStep] = useState(1);
  const [payment, setPayment] = useState<PaymentInfo>({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    setTimeout(() => {
      onComplete(payment);
      setStep(1);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white max-w-md w-full rounded-3xl overflow-hidden shadow-2xl p-8"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-brand-black">
              <X size={24} />
            </button>

            {step === 1 ? (
              <>
                <h2 className="text-2xl font-black uppercase tracking-tight mb-6">Secure Checkout</h2>
                <div className="bg-brand-gray p-4 rounded-2xl mb-6 flex justify-between items-center">
                  <span className="font-bold text-gray-500 uppercase text-xs">Total Amount</span>
                  <span className="font-black text-brand-red text-xl">${total.toFixed(2)}</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Cardholder Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none" 
                      placeholder="JOHN DOE"
                      value={payment.name}
                      onChange={e => setPayment({...payment, name: e.target.value.toUpperCase()})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Card Number</label>
                    <div className="relative">
                      <input 
                        required
                        type="text" 
                        maxLength={19}
                        className="w-full bg-brand-gray border-none rounded-xl p-4 pl-12 focus:ring-2 focus:ring-brand-red outline-none" 
                        placeholder="0000 0000 0000 0000"
                        value={payment.cardNumber}
                        onChange={e => setPayment({...payment, cardNumber: e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim()})}
                      />
                      <CreditCard className="absolute left-4 top-4 text-gray-400" size={20} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">Expiry (MM/YY)</label>
                      <input 
                        required
                        type="text" 
                        maxLength={5}
                        className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none" 
                        placeholder="MM/YY"
                        value={payment.expiry}
                        onChange={e => setPayment({...payment, expiry: e.target.value.replace(/\D/g, '').replace(/(.{2})/g, '$1/').replace(/\/$/, '')})}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-600">CVV</label>
                      <input 
                        required
                        type="password" 
                        maxLength={3}
                        className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none" 
                        placeholder="***"
                        value={payment.cvv}
                        onChange={e => setPayment({...payment, cvv: e.target.value.replace(/\D/g, '')})}
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-primary py-4 mt-4">
                    Pay Now
                  </button>
                </form>
              </>
            ) : (
              <div className="py-12 flex flex-col items-center text-center space-y-6">
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center"
                >
                  <CheckCircle2 size={40} />
                </motion.div>
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight">Payment Successful!</h2>
                  <p className="text-gray-500 mt-2">Your order is being prepared.</p>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2 }}
                    className="h-full bg-brand-red"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const OrderHistory = ({ orders }: { orders: Order[] }) => {
  return (
    <div className="pt-24 pb-20 px-4 max-w-4xl mx-auto">
      <div className="flex items-center space-x-4 mb-12">
        <div className="bg-brand-red p-3 rounded-2xl text-white">
          <History size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tight">Order History</h1>
          <p className="text-gray-500">Track your past cravings and reorder in one click.</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="bg-brand-gray rounded-3xl p-12 text-center space-y-4">
          <ShoppingBag className="mx-auto text-gray-300" size={64} />
          <h3 className="text-xl font-bold">No orders yet</h3>
          <p className="text-gray-500">Your future feasts will appear here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 pb-6 border-b border-gray-50">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Order ID</p>
                  <p className="font-black text-brand-black">#{order.id}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Date</p>
                  <p className="font-bold text-gray-600">{new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' : 
                    order.status === 'preparing' ? 'bg-blue-100 text-blue-600' : 
                    'bg-yellow-100 text-yellow-600'
                  }`}>
                    {order.status}
                  </span>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-600 mb-1">Total</p>
                  <p className="font-black text-brand-red text-xl">${order.total.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 bg-brand-gray p-2 rounded-xl pr-4">
                    <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-tight leading-none">{item.name}</p>
                      <p className="text-[10px] text-gray-500 font-bold">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const savedOrders = localStorage.getItem('crispyCrunchOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        const hasSeenPopup = localStorage.getItem('hasSeenExitPopup');
        if (!hasSeenPopup) {
          setShowExitPopup(true);
          localStorage.setItem('hasSeenExitPopup', 'true');
        }
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('crispyCrunchOrders', JSON.stringify(newOrders));
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredItems = selectedCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === selectedCategory);

  const renderPage = () => {
    switch (currentPage) {
      case 'menu':
        return (
          <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl mb-2">Our Full Menu</h1>
                <p className="text-gray-500">Freshly prepared, just for you.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'chicken', 'burgers', 'sides', 'drinks'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest transition-all ${selectedCategory === cat ? 'bg-brand-red text-white shadow-lg' : 'bg-brand-gray text-gray-500 hover:bg-gray-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredItems.map(item => (
                <FoodCard 
                  key={item.id} 
                  item={item} 
                  onAddToCart={addToCart} 
                  onDetail={(item) => {
                    setSelectedItem(item);
                    setCurrentPage('detail');
                  }} 
                />
              ))}
            </div>
          </div>
        );
      case 'detail':
        if (!selectedItem) {
          setCurrentPage('menu');
          return null;
        }
        return (
          <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
            <button 
              onClick={() => setCurrentPage('menu')}
              className="flex items-center text-gray-500 font-bold uppercase text-xs tracking-widest mb-8 hover:text-brand-red"
            >
              <X size={16} className="mr-2 rotate-45" /> Back to Menu
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[600px]">
                <img 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center space-x-2 mb-4">
                  {selectedItem.isBestSeller && (
                    <span className="bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Best Seller</span>
                  )}
                  <span className="bg-brand-gray text-gray-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{selectedItem.category}</span>
                </div>
                <h1 className="text-4xl md:text-6xl mb-4">{selectedItem.name}</h1>
                <p className="text-2xl font-black text-brand-red mb-6">${selectedItem.price}</p>
                <p className="text-gray-500 text-lg mb-8 leading-relaxed">{selectedItem.description}</p>
                
                <div className="space-y-6 mb-10">
                  <div>
                    <h3 className="font-bold uppercase text-sm mb-3">Nutritional Info</h3>
                    <div className="flex space-x-4">
                      <div className="bg-brand-gray px-4 py-2 rounded-xl">
                        <span className="block text-[10px] text-gray-400 font-bold uppercase">Calories</span>
                        <span className="font-black">{selectedItem.calories || '---'} kcal</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold uppercase text-sm mb-3">Customization</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Original', 'Spicy', 'Extra Crispy'].map(opt => (
                        <button key={opt} className="px-4 py-2 border-2 border-gray-100 rounded-xl font-bold text-xs hover:border-brand-red transition-colors">
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button onClick={() => addToCart(selectedItem)} className="flex-1 btn-primary text-xl py-5">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
            
            {/* Recommendations */}
            <div className="mt-24">
              <h2 className="text-3xl mb-8">You Might Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {MENU_ITEMS.filter(i => i.id !== selectedItem.id).slice(0, 4).map(item => (
                  <FoodCard 
                    key={item.id} 
                    item={item} 
                    onAddToCart={addToCart} 
                    onDetail={(item) => setSelectedItem(item)} 
                  />
                ))}
              </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <h1 className="text-5xl md:text-7xl mb-6">Our Story</h1>
                <p className="text-gray-500 text-lg">Founded in 1985, CrispyCrunch has been dedicated to one thing: the perfect crunch. We believe that fast food should never compromise on quality.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80" alt="Kitchen" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h2 className="text-4xl mb-6">Quality is our Secret Ingredient</h2>
                  <p className="text-gray-500 mb-6 leading-relaxed">Every piece of chicken is hand-breaded and cooked to order. We source our ingredients from local farmers who share our commitment to excellence.</p>
                  <ul className="space-y-4">
                    {[
                      { icon: <Utensils size={20} />, text: 'Hand-breaded daily' },
                      { icon: <Truck size={20} />, text: 'Farm-to-table sourcing' },
                      { icon: <Star size={20} />, text: 'Award-winning recipes' }
                    ].map((item, i) => (
                      <li key={i} className="flex items-center space-x-3 font-bold uppercase text-sm tracking-wide">
                        <span className="text-brand-red">{item.icon}</span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h1 className="text-5xl mb-8">Get In Touch</h1>
                <p className="text-gray-500 mb-10">Have a question or feedback? We'd love to hear from you. Our team is here to help.</p>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                      <input type="text" className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
                      <input type="email" className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Subject</label>
                    <select className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none">
                      <option>General Inquiry</option>
                      <option>Order Support</option>
                      <option>Feedback</option>
                      <option>Franchising</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Message</label>
                    <textarea rows={5} className="w-full bg-brand-gray border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-red outline-none resize-none" placeholder="How can we help?"></textarea>
                  </div>
                  <button type="button" className="btn-primary w-full py-4">Send Message</button>
                </form>
              </div>
              
              <div className="space-y-12">
                <div className="bg-brand-black text-white p-10 rounded-3xl shadow-2xl">
                  <h2 className="text-3xl mb-6">Find Us</h2>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-brand-red font-black uppercase text-xs tracking-widest mb-2">Headquarters</h4>
                      <p className="text-gray-400">123 Crunch Avenue, Crispy City, CC 12345</p>
                    </div>
                    <div>
                      <h4 className="text-brand-red font-black uppercase text-xs tracking-widest mb-2">Customer Support</h4>
                      <p className="text-gray-400">1-800-CRUNCHY (1-800-278-6249)</p>
                      <p className="text-gray-400">support@crispycrunch.com</p>
                    </div>
                    <div>
                      <h4 className="text-brand-red font-black uppercase text-xs tracking-widest mb-2">Hours</h4>
                      <p className="text-gray-400">Mon - Sun: 10:00 AM - 11:00 PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="rounded-3xl overflow-hidden h-80 shadow-xl grayscale hover:grayscale-0 transition-all duration-500">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0192978067665!2d-122.4013!3d37.7819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807d9f7f7f7f%3A0x7f7f7f7f7f7f7f7f!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1622483767028!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        );
      case 'orders':
        return <OrderHistory orders={orders} />;
      default: // Home
        return (
          <>
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1513185158878-8d8c182b013e?auto=format&fit=crop&w=1920&q=80" 
                  alt="Hero" 
                  className="w-full h-full object-cover brightness-[0.4]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <span className="inline-block bg-brand-red text-white font-black uppercase text-xs tracking-[0.3em] px-4 py-2 rounded-full mb-6">
                    New Arrival
                  </span>
                  <h1 className="text-6xl md:text-8xl text-white leading-[0.9] mb-6 drop-shadow-2xl">
                    CRAVING SOMETHING <span className="text-brand-red">FINGER LICKIN'</span> GOOD?
                  </h1>
                  <p className="text-white font-medium text-lg md:text-xl mb-10 max-w-lg drop-shadow-lg">
                    Experience the ultimate crunch with our signature secret recipe. Fresh, hot, and delivered in minutes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={() => setCurrentPage('menu')} className="btn-primary text-lg">Order Now</button>
                    <button onClick={() => setCurrentPage('menu')} className="btn-secondary text-lg bg-white text-brand-black hover:bg-brand-gray">View Menu</button>
                  </div>
                </motion.div>
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute right-10 bottom-20 hidden lg:block"
              >
                <div className="glass-card p-6 rounded-3xl flex items-center space-x-4">
                  <div className="bg-brand-red p-3 rounded-2xl text-white">
                    <Truck size={32} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Fast Delivery</p>
                    <p className="text-xl font-black">Under 30 Mins</p>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Featured Deals */}
            <section className="py-24 bg-brand-gray">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl mb-2">Hot Deals</h2>
                    <p className="text-gray-500">Limited time offers you can't resist.</p>
                  </div>
                  <button onClick={() => setCurrentPage('menu')} className="flex items-center font-bold uppercase text-xs tracking-widest text-brand-red hover:translate-x-2 transition-transform">
                    View All Deals <ChevronRight size={16} className="ml-1" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {DEALS.map((deal) => (
                    <motion.div 
                      key={deal.id}
                      whileHover={{ scale: 1.02 }}
                      className="relative h-80 rounded-3xl overflow-hidden shadow-2xl group"
                    >
                      <img 
                        src={deal.image} 
                        alt={deal.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
                        <div className="flex justify-between items-end">
                          <div>
                            <h3 className="text-3xl text-white mb-2">{deal.title}</h3>
                            <p className="text-gray-300 mb-4 max-w-xs">{deal.description}</p>
                            <div className="flex items-center space-x-4">
                              <span className="text-3xl font-black text-brand-red">${deal.price}</span>
                              <button onClick={() => setCurrentPage('menu')} className="bg-white text-brand-black px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-brand-red hover:text-white transition-all">
                                Claim Deal
                              </button>
                            </div>
                          </div>
                          <div className="hidden sm:block">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 text-right">Ends In</p>
                            <CountdownTimer expiryDate={deal.expiryDate} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Popular Items */}
            <section className="py-24">
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <h2 className="text-4xl md:text-5xl mb-4">Popular Choices</h2>
                  <p className="text-gray-500">The items our fans keep coming back for. Hand-breaded, fresh, and full of flavor.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {MENU_ITEMS.filter(i => i.isBestSeller).map(item => (
                    <FoodCard 
                      key={item.id} 
                      item={item} 
                      onAddToCart={addToCart} 
                      onDetail={(item) => {
                        setSelectedItem(item);
                        setCurrentPage('detail');
                      }} 
                    />
                  ))}
                </div>
                
                <div className="mt-16 text-center">
                  <button onClick={() => setCurrentPage('menu')} className="btn-outline">Explore Full Menu</button>
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-brand-black text-white overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-red blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-red blur-[120px] rounded-full" />
              </div>
              
              <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {[
                    { icon: <Truck size={40} />, title: 'Fast Delivery', desc: 'Your food arrives hot and fresh in under 30 minutes, or it\'s on us.' },
                    { icon: <Utensils size={40} />, title: 'Fresh Quality', desc: 'We only use 100% fresh chicken, hand-breaded daily in our kitchens.' },
                    { icon: <Star size={40} />, title: 'Top Rated', desc: 'Voted #1 crispy chicken brand for 5 years running by our loyal fans.' }
                  ].map((feature, i) => (
                    <div key={i} className="text-center space-y-6 p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
                      <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-red rounded-2xl shadow-lg shadow-red-500/20">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl">{feature.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="py-24">
              <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl text-center mb-16">What Our Fans Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {REVIEWS.map((review) => (
                    <div key={review.id} className="bg-brand-gray p-10 rounded-3xl relative">
                      <div className="flex items-center space-x-1 text-brand-red mb-6">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-xl font-medium mb-8 leading-relaxed italic">"{review.comment}"</p>
                      <div className="flex items-center space-x-4">
                        <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                        <div>
                          <p className="font-bold uppercase tracking-wide text-sm">{review.user}</p>
                          <p className="text-xs text-gray-400 font-bold uppercase">Verified Customer</p>
                        </div>
                      </div>
                      <div className="absolute top-10 right-10 opacity-10">
                        <Utensils size={80} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* App Download */}
            <section className="py-24 bg-brand-red text-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                  <div className="lg:w-1/2 space-y-8">
                    <h2 className="text-5xl md:text-7xl leading-none">EARN REWARDS ON EVERY ORDER</h2>
                    <p className="text-white/80 text-lg">Download the CrispyCrunch app today and get exclusive access to secret menu items, faster checkout, and loyalty points.</p>
                    <div className="flex flex-wrap gap-4">
                      <button className="bg-brand-black text-white px-8 py-4 rounded-2xl flex items-center space-x-3 hover:bg-gray-900 transition-all">
                        <Smartphone size={24} />
                        <div className="text-left">
                          <p className="text-[10px] font-bold uppercase opacity-60">Download on the</p>
                          <p className="text-lg font-black leading-none">App Store</p>
                        </div>
                      </button>
                      <button className="bg-brand-black text-white px-8 py-4 rounded-2xl flex items-center space-x-3 hover:bg-gray-900 transition-all">
                        <Smartphone size={24} />
                        <div className="text-left">
                          <p className="text-[10px] font-bold uppercase opacity-60">Get it on</p>
                          <p className="text-lg font-black leading-none">Google Play</p>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="lg:w-1/2 relative">
                    <motion.div 
                      animate={{ y: [0, -20, 0] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="relative z-10"
                    >
                      <img 
                        src="https://picsum.photos/seed/app-mockup/800/1200" 
                        alt="App Mockup" 
                        className="w-full max-w-md mx-auto rounded-[3rem] shadow-2xl border-8 border-brand-black"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/10 blur-[100px] rounded-full" />
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={setCurrentPage}
      />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <span className="text-3xl font-black tracking-tighter uppercase text-brand-red">
                Crispy<span className="text-white">Crunch</span>
              </span>
              <p className="text-gray-400 text-sm leading-relaxed">The world's boldest crispy chicken brand. Freshly prepared, secret recipe, and finger lickin' good since 1985.</p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-8 text-brand-red">Quick Links</h4>
              <ul className="space-y-4">
                {['Menu', 'Deals', 'About Us', 'Contact', 'Orders'].map(link => (
                  <li key={link}>
                    <button onClick={() => setCurrentPage(link.toLowerCase().replace(' ', ''))} className="text-gray-300 hover:text-white transition-colors text-sm font-bold uppercase tracking-wide">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-8 text-brand-red">Support</h4>
              <ul className="space-y-4">
                {['FAQ', 'Delivery Info', 'Privacy Policy', 'Terms of Service', 'Nutrition'].map(link => (
                  <li key={link}>
                    <button className="text-gray-300 hover:text-white transition-colors text-sm font-bold uppercase tracking-wide">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-black uppercase text-xs tracking-[0.2em] mb-8 text-brand-red">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-6">Get the latest deals and news delivered to your inbox.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-white/5 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-brand-red outline-none"
                />
                <button className="absolute right-2 top-2 p-2 bg-brand-red rounded-lg hover:bg-red-700 transition-all">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">© 2026 CrispyCrunch Global Inc. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6 opacity-30 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" alt="Paypal" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + (cart.length > 0 ? 2.99 : 0)}
        onComplete={(payment) => {
          const newOrder: Order = {
            id: Math.random().toString(36).substr(2, 9).toUpperCase(),
            date: new Date().toISOString(),
            items: [...cart],
            total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) + (cart.length > 0 ? 2.99 : 0),
            status: 'preparing'
          };
          saveOrders([newOrder, ...orders]);
          setCart([]);
          setIsCheckoutOpen(false);
          setCurrentPage('orders');
        }}
      />
      
      <ExitIntentPopup 
        isOpen={showExitPopup} 
        onClose={() => setShowExitPopup(false)} 
      />

      {/* Floating Cart Button (Mobile) */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 md:hidden bg-brand-red text-white p-4 rounded-full shadow-2xl z-40 animate-bounce"
      >
        <ShoppingBag size={24} />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-brand-black text-white text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
            {cart.reduce((sum, i) => sum + i.quantity, 0)}
          </span>
        )}
      </button>
    </div>
  );
}
