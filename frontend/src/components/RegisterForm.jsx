import React, { useState, useRef } from 'react';
import { Mail, Lock, User, Phone, Camera, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterForm({ onSubmit, onToggleMode }) {
  const fileInputRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handlePicChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!name) tempErrors.name = "Full name is required";
    if (!email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!phone) tempErrors.phone = "Phone number is required";
    if (!password) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }
    if (password !== confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }
    if (!agreeTerms) {
      tempErrors.agreeTerms = "You must agree to the Terms & Conditions";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ name, email, phone, password, profilePic });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-5">
      <div className="space-y-1.5 text-center md:text-left">
        <h2 className="font-heading text-3xl text-white font-semibold">
          Create Account
        </h2>
        <p className="text-xs text-gray-400 font-serif">
          Sign up to customize your skin analytics dashboard.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Profile Pic Upload */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <span className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold">
            Profile Portrait (Optional)
          </span>
          <div className="flex items-center space-x-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 bg-white/5 flex items-center justify-center">
              {profilePic ? (
                <img src={profilePic} alt="Profile Preview" className="w-full h-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-gray-500" />
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center text-white"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs border border-white/15 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-all text-white font-medium"
            >
              Choose Image
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handlePicChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="name">
            Full Name
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
              <User className="w-4 h-4" />
            </span>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Giselle Bennett"
              className={`w-full bg-white/5 border ${
                errors.name ? 'border-red-400' : 'border-white/10'
              } rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300`}
            />
          </div>
          {errors.name && <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
              <Mail className="w-4 h-4" />
            </span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="giselle@example.com"
              className={`w-full bg-white/5 border ${
                errors.email ? 'border-red-400' : 'border-white/10'
              } rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300`}
            />
          </div>
          {errors.email && <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-1">
          <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="phone">
            Phone Number
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
              <Phone className="w-4 h-4" />
            </span>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 019-2834"
              className={`w-full bg-white/5 border ${
                errors.phone ? 'border-red-400' : 'border-white/10'
              } rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300`}
            />
          </div>
          {errors.phone && <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.phone}</p>}
        </div>

        {/* Passwords in Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className={`w-full bg-white/5 border ${
                  errors.password ? 'border-red-400' : 'border-white/10'
                } rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300`}
              />
            </div>
            {errors.password && <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.password}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xxs uppercase tracking-wider text-beauty-300 font-semibold" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••"
                className={`w-full bg-white/5 border ${
                  errors.confirmPassword ? 'border-red-400' : 'border-white/10'
                } rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-beauty-500/60 focus:bg-white/8 transition-all duration-300`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.confirmPassword}</p>
            )}
          </div>
        </div>

        {/* Agree terms */}
        <div className="space-y-1 pt-1">
          <label className="flex items-start space-x-2 text-xxs text-gray-400 hover:text-white cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-0.5 rounded bg-white/5 border-white/10 text-beauty-500 focus:ring-beauty-500/50"
            />
            <span className="leading-tight">
              I agree to the <a href="#terms" className="text-beauty-400 hover:underline">Terms of Service</a> and{' '}
              <a href="#privacy" className="text-beauty-400 hover:underline">Privacy Policy</a>
            </span>
          </label>
          {errors.agreeTerms && <p className="text-xxs text-red-400 font-mono mt-0.5">{errors.agreeTerms}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full btn-primary flex items-center justify-center gap-2 mt-2"
        >
          Register <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="text-center text-xs text-gray-500 pt-1">
        Already have an account?{' '}
        <button
          onClick={onToggleMode}
          className="text-beauty-400 hover:text-beauty-300 font-semibold underline"
          type="button"
        >
          Sign in here
        </button>
      </div>
    </div>
  );
}
