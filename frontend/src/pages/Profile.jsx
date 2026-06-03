import React, { useState } from 'react';
import { User, Shield, Compass, Sparkles, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import UserProfileCard from '../components/UserProfileCard';

export default function Profile({ user, setUser, wishlist, onRemoveWishlist }) {
  const [activeTab, setActiveTab] = useState('profile'); // profile, preferences, security
  
  // Profile settings form state
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || '');
  
  // Beauty Preferences form state
  const [skinType, setSkinType] = useState(user.skinType || 'Dry');
  const [finishPreference, setFinishPreference] = useState(user.finishPreference || 'Dewy / Luminous');
  const [selectedBrands, setSelectedBrands] = useState(user.favoriteBrands || ['Chanel', 'Fenty']);
  
  // Security State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const brandOptions = ['Chanel', 'Fenty Beauty', 'Dior', 'Hourglass', 'Charlotte Tilbury', 'Glossier', 'Estée Lauder'];

  const handleProfileSave = (e) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      name,
      email,
      phone
    }));
    alert("Profile settings saved successfully!");
  };

  const handlePreferencesSave = (e) => {
    e.preventDefault();
    setUser(prev => ({
      ...prev,
      skinType,
      finishPreference,
      favoriteBrands: selectedBrands
    }));
    alert("Beauty preferences updated!");
  };

  const handleSecuritySave = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated successfully!");
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleBrandToggle = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-80px)] overflow-y-auto pb-8 scrollbar-hide">
      {/* Left side: User profile card & tabs */}
      <div className="w-full lg:w-80 space-y-4">
        <UserProfileCard user={user} onEditClick={() => setActiveTab('profile')} />
        
        {/* Navigation Tabs */}
        <div className="bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-2xl p-2.5 flex flex-col gap-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'profile'
                ? 'bg-beauty-600/15 border border-beauty-500/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            type="button"
          >
            Personal Information
          </button>
          <button
            onClick={() => setActiveTab('preferences')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'preferences'
                ? 'bg-beauty-600/15 border border-beauty-500/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            type="button"
          >
            Beauty Preferences
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'wishlist'
                ? 'bg-beauty-600/15 border border-beauty-500/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            type="button"
          >
            Wishlist ({wishlist.length})
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'security'
                ? 'bg-beauty-600/15 border border-beauty-500/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            type="button"
          >
            Password & Security
          </button>
        </div>
      </div>

      {/* Right side: Detailed Settings Form sheets */}
      <div className="flex-grow bg-white/[0.02] border border-white/5 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-luxury">
        <AnimatePresence mode="wait">
          {/* TAB: PROFILE PERSONAL INFORMATION */}
          {activeTab === 'profile' && (
            <motion.form
              key="profile"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onSubmit={handleProfileSave}
              className="space-y-6"
            >
              <div className="border-b border-white/5 pb-4">
                <h3 className="font-heading text-xl text-white font-semibold tracking-wide">Personal Details</h3>
                <p className="text-xxs text-gray-500 mt-1">Configure your primary contact information.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="prof-name">
                    Full Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="prof-email">
                    Email Address
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="prof-phone">
                    Phone Number
                  </label>
                  <input
                    id="prof-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary text-xs py-2.5 px-6 font-semibold">
                Save Details
              </button>
            </motion.form>
          )}

          {/* TAB: BEAUTY PREFERENCES */}
          {activeTab === 'preferences' && (
            <motion.form
              key="preferences"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onSubmit={handlePreferencesSave}
              className="space-y-6"
            >
              <div className="border-b border-white/5 pb-4">
                <h3 className="font-heading text-xl text-white font-semibold tracking-wide">Skin & Formula Profiles</h3>
                <p className="text-xxs text-gray-500 mt-1">Configure skin preferences to recalibrate AI matches.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Skin Type selector */}
                <div className="space-y-2">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold">
                    Skin Type
                  </label>
                  <select
                    value={skinType}
                    onChange={(e) => setSkinType(e.target.value)}
                    className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-beauty-500/60"
                  >
                    <option value="Dry">Dry / Dehydrated</option>
                    <option value="Oily">Oily / Shiny</option>
                    <option value="Combination">Combination</option>
                    <option value="Normal">Normal / Balanced</option>
                  </select>
                </div>

                {/* Finish Preference selector */}
                <div className="space-y-2">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold">
                    Finish preference
                  </label>
                  <select
                    value={finishPreference}
                    onChange={(e) => setFinishPreference(e.target.value)}
                    className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-beauty-500/60"
                  >
                    <option value="Dewy / Luminous">Dewy / Luminous</option>
                    <option value="Satin / Natural">Satin / Natural</option>
                    <option value="Matte / Velvet">Matte / Velvet</option>
                  </select>
                </div>
              </div>

              {/* Brands checklist */}
              <div className="space-y-2">
                <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold">
                  Favorite Brands
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {brandOptions.map((brand) => (
                    <label
                      key={brand}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xxs font-semibold cursor-pointer select-none transition-all ${
                        selectedBrands.includes(brand)
                          ? 'bg-beauty-500/10 border-beauty-500 text-white'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="hidden"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn-primary text-xs py-2.5 px-6 font-semibold">
                Save Preferences
              </button>
            </motion.form>
          )}

          {/* TAB: WISHLIST */}
          {activeTab === 'wishlist' && (
            <motion.div
              key="wishlist"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-white/5 pb-4">
                <h3 className="font-heading text-xl text-white font-semibold tracking-wide">Saved Match Wishlist</h3>
                <p className="text-xxs text-gray-500 mt-1">Cosmetic items saved from matches dashboard.</p>
              </div>

              {wishlist.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-500 mx-auto">
                    <Heart className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-gray-400 font-serif">No products saved to wishlist yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-beauty-500/20 transition-all duration-300"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-lg overflow-hidden flex-shrink-0">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            '💄'
                          )}
                        </div>
                        <div>
                          <p className="text-xxs uppercase tracking-wider text-beauty-400 font-semibold">{item.brand}</p>
                          <h4 className="text-xs text-white font-medium line-clamp-1">{item.name}</h4>
                          <span className="text-xxs text-gray-400 font-mono">${item.price.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveWishlist(item.id)}
                        className="text-xxs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/5 px-2.5 py-1.5 rounded-lg border border-red-500/10 hover:border-transparent transition-colors"
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB: PASSWORD & SECURITY */}
          {activeTab === 'security' && (
            <motion.form
              key="security"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onSubmit={handleSecuritySave}
              className="space-y-6"
            >
              <div className="border-b border-white/5 pb-4">
                <h3 className="font-heading text-xl text-white font-semibold tracking-wide">Account Security</h3>
                <p className="text-xxs text-gray-500 mt-1">Configure passcodes to secure skin metric data.</p>
              </div>

              <div className="space-y-4 max-w-sm">
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="curr-pass">
                    Current Password
                  </label>
                  <input
                    id="curr-pass"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-beauty-500/60"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="new-pass">
                    New Password
                  </label>
                  <input
                    id="new-pass"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-beauty-500/60"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="conf-pass">
                    Confirm New Password
                  </label>
                  <input
                    id="conf-pass"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-beauty-500/60"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary text-xs py-2.5 px-6 font-semibold">
                Change Password
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
