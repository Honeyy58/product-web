import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, MessageSquare, User, Settings } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

// Import Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

// Import Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import SkinToneScanner from './components/SkinToneScanner';

function AuthenticatedLayout({ children, activeTab, setActiveTab, onLogout, user, onStartScan }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'profile' || tabId === 'settings') {
      navigate('/profile');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dark-950 text-gray-100 relative">
      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar navigation */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 transform ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static transition-transform duration-300 ease-in-out h-screen`}
      >
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onLogout={onLogout}
          user={user}
        />
      </div>

      {/* Main Content Pane */}
      <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
        <Navbar
          onMenuClick={() => setIsMobileMenuOpen(true)}
          onStartScan={onStartScan}
          activeTab={activeTab}
        />
        <main className="flex-grow p-4 md:p-6 overflow-y-auto scrollbar-hide bg-gradient-to-b from-[#121212] to-[#0a0a0a]">
          {children}
        </main>
      </div>
    </div>
  );
}

function MainAppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();

  // Global states
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default logged in for demo
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [user, setUser] = useState({
    name: 'Giselle Bennett',
    email: 'giselle@auraai.beauty',
    phone: '+1 (555) 304-9844',
    profilePic: null,
    skinType: 'Dry',
    favoriteBrands: ['Chanel', 'Dior'],
    finishPreference: 'Dewy / Luminous',
    skinTone: 'Warm Peach',
    skinToneHex: '#E5CCA9',
    pantone: '13-1013 TPG',
    matchedShade: 'Warm Ivory 120'
  });

  const [wishlist, setWishlist] = useState([]);

  // Mock Cosmetic Products list
  const initialProducts = [
    {
      id: 1,
      brand: 'CHANEL',
      name: 'Vitalumière Satin Smoothing Fluid',
      category: 'Foundation',
      price: 65.0,
      rating: 4.8,
      reviews: 142,
      matchScore: 98,
      image: 'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&q=80&w=256'
    },
    {
      id: 2,
      brand: 'DIOR',
      name: 'Backstage Face & Body Foundation',
      category: 'Foundation',
      price: 43.0,
      rating: 4.7,
      reviews: 210,
      matchScore: 95,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=256'
    },
    {
      id: 3,
      brand: 'CHARLOTTE TILBURY',
      name: 'Matte Revolution - Pillow Talk',
      category: 'Lipstick',
      price: 36.0,
      rating: 4.9,
      reviews: 380,
      matchScore: 92,
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=256'
    },
    {
      id: 4,
      brand: 'HOURGLASS',
      name: 'Ambient Lighting Blush',
      category: 'Blush',
      price: 45.0,
      rating: 4.8,
      reviews: 95,
      matchScore: 90,
      image: 'https://images.unsplash.com/photo-1631730359575-38e4755d772b?auto=format&fit=crop&q=80&w=256'
    },
    {
      id: 5,
      brand: 'FENTY BEAUTY',
      name: "Pro Filt'r Soft Matte foundation",
      category: 'Foundation',
      price: 40.0,
      rating: 4.6,
      reviews: 540,
      matchScore: 88,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=256'
    },
    {
      id: 6,
      brand: 'GLOSSIER',
      name: 'Boy Brow Volumizing Pomade',
      category: 'Eyeshadow',
      price: 18.0,
      rating: 4.5,
      reviews: 640,
      matchScore: 85,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=256'
    }
  ];

  const [products, setProducts] = useState(initialProducts);

  useEffect(() => {
    // Keep tab highlighting active based on route path
    if (location.pathname.startsWith('/profile')) {
      setActiveTab('profile');
    } else if (location.pathname.startsWith('/dashboard')) {
      if (activeTab !== 'chat' && activeTab !== 'products') {
        setActiveTab('chat');
      }
    }
  }, [location.pathname]);

  const handleLogin = (credentials) => {
    setIsAuthenticated(true);
    setUser(prev => ({
      ...prev,
      email: credentials.email
    }));
    toast.success("Successfully signed in!");
  };

  const handleRegister = (profileData) => {
    setIsAuthenticated(true);
    setUser(prev => ({
      ...prev,
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone,
      profilePic: profileData.profilePic || null
    }));
    toast.success("Successfully registered!");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    toast.success("Signed out successfully!");
    navigate('/login');
  };

  const handleAddToWishlist = (product, isAdding) => {
    if (isAdding) {
      if (!wishlist.some((item) => item.id === product.id)) {
        setWishlist((prev) => [...prev, product]);
        toast.success(`${product.name} saved to wishlist!`);
      }
    } else {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      toast.success(`${product.name} removed from wishlist.`);
    }
  };

  const handleRemoveWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    toast.success("Removed from wishlist.");
  };

  const handleBuyNow = (product) => {
    toast(`Redirecting to luxury checkout for ${product.name}...`, {
      icon: '🛍️',
      style: {
        borderRadius: '10px',
        background: '#1e1e1e',
        color: '#fff',
        border: '1px solid rgba(183,110,121,0.2)'
      }
    });
  };

  const handleScanComplete = (scanData) => {
    setUser(prev => ({
      ...prev,
      skinTone: scanData.tone,
      skinToneHex: scanData.hex,
      pantone: scanData.pantone,
      matchedShade: scanData.matchedShade
    }));
    
    toast.success(`Analysis Complete: Matched ${scanData.tone}!`, {
      icon: '✨',
      style: {
        borderRadius: '10px',
        background: '#1e1e1e',
        color: '#fff',
        border: '1px solid rgba(183,110,121,0.2)'
      }
    });
  };

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      
      <Routes>
        {/* Auth routes */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/register"
          element={!isAuthenticated ? <Register onRegister={handleRegister} /> : <Navigate to="/dashboard" />}
        />

        {/* Dashboard routes */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <AuthenticatedLayout
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onLogout={handleLogout}
                user={user}
                onStartScan={() => setIsScannerOpen(true)}
              >
                <Dashboard
                  user={user}
                  setUser={setUser}
                  products={products}
                  onAddToWishlist={handleAddToWishlist}
                  onBuyNow={handleBuyNow}
                  onStartScan={() => setIsScannerOpen(true)}
                />
              </AuthenticatedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Profile routes */}
        <Route
          path="/profile"
          element={
            isAuthenticated ? (
              <AuthenticatedLayout
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onLogout={handleLogout}
                user={user}
                onStartScan={() => setIsScannerOpen(true)}
              >
                <Profile
                  user={user}
                  setUser={setUser}
                  wishlist={wishlist}
                  onRemoveWishlist={handleRemoveWishlist}
                />
              </AuthenticatedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Catchall redirect */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>

      {/* Global Skin Analyzer modal overlay */}
      <SkinToneScanner
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanComplete={handleScanComplete}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MainAppRoutes />
    </BrowserRouter>
  );
}
