"use client";
import { useState, useEffect } from 'react';

// API URL - Environment variable se ya default localhost
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

interface Product {
  _id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  icon: string;
  color: string;
}

const colorMap: Record<string, string> = {
  blue: "from-blue-500/20 to-blue-600/5 border-blue-500/30",
  purple: "from-purple-500/20 to-purple-600/5 border-purple-500/30",
  cyan: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/30",
  green: "from-green-500/20 to-green-600/5 border-green-500/30",
  indigo: "from-indigo-500/20 to-indigo-600/5 border-indigo-500/30",
  yellow: "from-yellow-500/20 to-yellow-600/5 border-yellow-500/30",
  pink: "from-pink-500/20 to-pink-600/5 border-pink-500/30",
  emerald: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30",
  orange: "from-orange-500/20 to-orange-600/5 border-orange-500/30",
  red: "from-red-500/20 to-red-600/5 border-red-500/30",
  violet: "from-violet-500/20 to-violet-600/5 border-violet-500/30",
  teal: "from-teal-500/20 to-teal-600/5 border-teal-500/30",
};

const btnColorMap: Record<string, string> = {
  blue: "bg-blue-600 hover:bg-blue-700",
  purple: "bg-purple-600 hover:bg-purple-700",
  cyan: "bg-cyan-600 hover:bg-cyan-700",
  green: "bg-green-600 hover:bg-green-700",
  indigo: "bg-indigo-600 hover:bg-indigo-700",
  yellow: "bg-yellow-600 hover:bg-yellow-700",
  pink: "bg-pink-600 hover:bg-pink-700",
  emerald: "bg-emerald-600 hover:bg-emerald-700",
  orange: "bg-orange-600 hover:bg-orange-700",
  red: "bg-red-600 hover:bg-red-700",
  violet: "bg-violet-600 hover:bg-violet-700",
  teal: "bg-teal-600 hover:bg-teal-700",
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({
    fullName: false,
    phone: false,
    email: false,
    customPassword: false
  });
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    customPassword: '',
    productType: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleOrderClick = (productName: string) => {
    setSelectedProduct(productName);
    setFormData(prev => ({ ...prev, productType: productName }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const getNameError = () => {
    if (!touched.fullName || formData.fullName === '') return '';
    if (formData.fullName.trim().length < 3) return 'Name kam se kam 3 characters ka hona chahiye';
    return '';
  };

  const getPhoneError = () => {
    if (!touched.phone || formData.phone === '') return '';
    const cleanPhone = formData.phone.replace(/\s/g, '').replace(/^\+91/, '');
    if (!/^[0-9]+$/.test(cleanPhone)) return 'Phone number mein sirf digits hone chahiye';
    if (cleanPhone.length !== 10) return `Phone number exactly 10 digits ka hona chahiye (abhi ${cleanPhone.length} digits hain)`;
    return '';
  };

  const getEmailError = () => {
    if (!touched.email || formData.email === '') return '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return 'Valid email address dalein (jaise: example@gmail.com)';
    return '';
  };

  const getPasswordError = () => {
    if (!touched.customPassword || formData.customPassword === '') return '';
    if (formData.customPassword.length < 6) return `Password kam se kam 6 characters ka hona chahiye (abhi ${formData.customPassword.length} characters hain)`;
    return '';
  };

  const getInputClass = (fieldName: string, hasError: boolean) => {
    const baseClass = "w-full bg-gray-800 border rounded-xl p-3 text-white focus:ring-2 outline-none transition-all duration-200";
    
    if (hasError && touched[fieldName as keyof typeof touched]) {
      return `${baseClass} border-red-500 focus:border-red-500 focus:ring-red-500/50`;
    }
    return `${baseClass} border-gray-700 focus:border-blue-500 focus:ring-blue-500/50`;
  };

  const validateForm = () => {
    if (formData.fullName.trim().length < 3) {
      setError('Name kam se kam 3 characters ka hona chahiye.');
      return false;
    }

    const cleanPhone = formData.phone.replace(/\s/g, '').replace(/^\+91/, '');
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setError('Phone number exactly 10 digits ka hona chahiye.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Valid email address dalein.');
      return false;
    }

    if (formData.customPassword.length < 6) {
      setError('Password kam se kam 6 characters ka hona chahiye.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    setTouched({
      fullName: true,
      phone: true,
      email: true,
      customPassword: true
    });

    if (!validateForm()) {
      return;
    }

    setOrderLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.status === 429) {
        setError('⚠️ Bahut zyada orders! Please 1 ghante baad try karein. Security reason se temporary block hai.');
        setOrderLoading(false);
        return;
      }
      
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setError(data.message || 'Order failed.');
      }
    } catch (err) {
      setError('Server error. Please try again later.');
    } finally {
      setOrderLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedProduct(null);
    setIsSubmitted(false);
    setError('');
    setTouched({ fullName: false, phone: false, email: false, customPassword: false });
    setFormData({ fullName: '', phone: '', email: '', customPassword: '', productType: '' });
  };

  // Success Screen
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
        <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl max-w-md w-full text-center border border-green-500/30">
          <div className="text-7xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-green-400 mb-2">Order Received!</h1>
          <p className="text-gray-400 mb-2">Aapka order successfully receive ho gaya hai.</p>
          <p className="text-sm text-gray-500 mb-6">
            Product: <span className="text-white font-semibold">{formData.productType}</span>
          </p>
          <p className="text-gray-300 mb-6">
            Payment aur product access ke liye turant WhatsApp par contact karein.
          </p>

          <a
            href={`https://wa.me/919951442154?text=Hi!%20Maine%20abhi%20order%20place%20kiya%20hai%20website%20se.%20Product:%20${encodeURIComponent(formData.productType)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-4 rounded-xl transition duration-300 mb-4 flex items-center justify-center gap-3 text-lg"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            WhatsApp par Contact Karein
          </a>

          <button onClick={handleBack} className="text-gray-400 hover:text-white text-sm underline mt-2">
            ← Products Page par Wapas Jayein
          </button>
        </div>
      </div>
    );
  }

  // Order Form Screen
  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
        <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl max-w-md w-full border border-gray-800">
          <button onClick={() => setSelectedProduct(null)} className="text-gray-400 hover:text-white mb-4 flex items-center gap-2">
            ← Back to Products
          </button>

          <h1 className="text-2xl font-bold text-center mb-1 text-blue-400">Place Your Order</h1>
          <p className="text-center mb-6">
            Product: <span className="text-white font-semibold">{selectedProduct}</span>
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4 flex items-start gap-2">
              <span className="text-xl">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
              <input 
                type="text" 
                name="fullName" 
                value={formData.fullName} 
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Aapka poora naam" 
                className={getInputClass('fullName', !!getNameError())}
                required 
              />
              {getNameError() && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <span>❌</span> {getNameError()}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number (WhatsApp)</label>
              <input 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="10 digit number (bina +91 ke)" 
                className={getInputClass('phone', !!getPhoneError())}
                required 
                maxLength={15}
              />
              {getPhoneError() && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <span>❌</span> {getPhoneError()}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Gmail Address</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="example@gmail.com" 
                className={getInputClass('email', !!getEmailError())}
                required 
              />
              {getEmailError() && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <span>❌</span> {getEmailError()}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Custom Password (Product Access ke liye)</label>
              <input 
                type="text" 
                name="customPassword" 
                value={formData.customPassword} 
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Kam se kam 6 characters" 
                className={getInputClass('customPassword', !!getPasswordError())}
                required 
              />
              {getPasswordError() && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <span>❌</span> {getPasswordError()}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">Ye password aapko product access karne ke liye use hoga.</p>
            </div>

            <button 
              type="submit" 
              disabled={orderLoading} 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition duration-300 mt-4 disabled:bg-gray-600 disabled:cursor-not-allowed text-lg"
            >
              {orderLoading ? '⏳ Processing...' : '🛒 Confirm Order'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-2xl">Loading products...</div>
      </div>
    );
  }

  // Main Products Page
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Digital Store
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Premium Courses, Telegram Bots, Tools & Custom Development Services
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl px-6 py-3">
                <div className="text-2xl font-bold text-green-400">{products.length}+</div>
                <div className="text-xs text-gray-400">Products</div>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl px-6 py-3">
                <div className="text-2xl font-bold text-blue-400">500+</div>
                <div className="text-xs text-gray-400">Happy Customers</div>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-xl px-6 py-3">
                <div className="text-2xl font-bold text-purple-400">24/7</div>
                <div className="text-xs text-gray-400">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      {products.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white border border-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-400 mb-2">Koi products nahi hain</h2>
            <p className="text-gray-500">Admin panel se products add karein</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product._id}
                className={`bg-gradient-to-br ${colorMap[product.color] || colorMap.blue} border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 group`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{product.icon}</div>
                  <span className="text-xs font-medium bg-white/10 text-gray-300 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-black text-white">{product.price}</span>
                  <button
                    onClick={() => handleOrderClick(product.name)}
                    className={`${btnColorMap[product.color] || btnColorMap.blue} text-white font-semibold py-2.5 px-6 rounded-xl transition duration-300 shadow-lg`}
                  >
                    Order Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-800">
          <p className="text-gray-600 text-sm">
            © 2026 Digital Store. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs mt-2">
            Need help? Contact us on WhatsApp: +919951442154
          </p>
        </div>
      </div>
    </div>
  );
}