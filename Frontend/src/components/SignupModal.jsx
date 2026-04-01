import React, { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';

function SignupModal({ isOpen, onClose, onSignup }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.fullName.trim()) {
      setError('Full name is required');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Store in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.some((u) => u.email === formData.email)) {
      setError('Email already registered');
      setLoading(false);
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password, // In real app, hash this!
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setLoading(false);
    onSignup(newUser);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
      <div className='bg-dark-800 rounded-2xl border border-dark-700 w-full max-w-md shadow-2xl animate-fade-in'>
        {/* Header */}
        <div className='flex items-center justify-between p-6 border-b border-dark-700'>
          <h2 className='text-2xl font-bold text-white'>Create Account</h2>
          <button
            onClick={onClose}
            className='text-gray-400 hover:text-white transition-colors'
          >
            <X className='w-6 h-6' />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className='p-6 space-y-4'>
          {/* Full Name */}
          <div>
            <label className='block text-sm font-medium text-gray-300 mb-2'>
              Full Name
            </label>
            <div className='relative'>
              <User className='absolute left-3 top-3 w-5 h-5 text-primary-500' />
              <input
                type='text'
                name='fullName'
                value={formData.fullName}
                onChange={handleChange}
                placeholder='John Doe'
                className='w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all'
                disabled={loading}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className='block text-sm font-medium text-gray-300 mb-2'>
              Email Address
            </label>
            <div className='relative'>
              <Mail className='absolute left-3 top-3 w-5 h-5 text-primary-500' />
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='john@example.com'
                className='w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all'
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className='block text-sm font-medium text-gray-300 mb-2'>
              Password
            </label>
            <div className='relative'>
              <Lock className='absolute left-3 top-3 w-5 h-5 text-primary-500' />
              <input
                type='password'
                name='password'
                value={formData.password}
                onChange={handleChange}
                placeholder='At least 6 characters'
                className='w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all'
                disabled={loading}
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className='block text-sm font-medium text-gray-300 mb-2'>
              Confirm Password
            </label>
            <div className='relative'>
              <Lock className='absolute left-3 top-3 w-5 h-5 text-primary-500' />
              <input
                type='password'
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder='Confirm your password'
                className='w-full pl-10 pr-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all'
                disabled={loading}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className='bg-red-900/20 border border-red-500/30 rounded-lg p-3 flex items-center gap-2'>
              <div className='w-2 h-2 bg-red-500 rounded-full'></div>
              <p className='text-red-200 text-sm'>{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type='submit'
            disabled={loading}
            className='w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          <p className='text-center text-gray-400 text-sm'>
            Already have an account?{' '}
            <button
              type='button'
              onClick={onClose}
              className='text-primary-400 hover:text-primary-300 transition-colors'
            >
              Sign in here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupModal;
