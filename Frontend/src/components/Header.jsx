import React from 'react';
import { Image as ImageIcon, LogOut, User } from 'lucide-react';

function Header({ currentUser, onLoginClick, onSignupClick, onLogout }) {
  return (
    <header className='bg-gradient-to-r from-dark-900 to-dark-800 border-b border-dark-700/50 py-6 md:py-8'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between mb-6'>
          {/* Logo & Title */}
          <div className='flex items-center gap-3'>
            <div className='p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl'>
              <ImageIcon className='w-8 h-8 text-white' />
            </div>
            <div>
              <h1 className='text-3xl md:text-4xl font-bold gradient-text'>
                Image Gallery
              </h1>
            </div>
          </div>

          {/* Auth Buttons */}
          <div className='flex items-center gap-3'>
            {currentUser ? (
              <>
                {/* User Profile */}
                <div className='flex items-center gap-3 px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg'>
                  <div className='w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center'>
                    <User className='w-4 h-4 text-white' />
                  </div>
                  <div className='hidden sm:block'>
                    <p className='text-sm font-medium text-white'>
                      {currentUser.fullName}
                    </p>
                    <p className='text-xs text-gray-400'>{currentUser.email}</p>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={onLogout}
                  className='flex items-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-lg transition-all duration-300'
                  title='Logout'
                >
                  <LogOut className='w-4 h-4' />
                  <span className='hidden sm:inline text-sm font-medium'>Logout</span>
                </button>
              </>
            ) : (
              <>
                {/* Login Button */}
                <button
                  onClick={onLoginClick}
                  className='px-4 py-2 bg-dark-800 hover:bg-dark-700 text-white border border-dark-700 rounded-lg transition-all duration-300 text-sm font-medium'
                >
                  Sign In
                </button>

                {/* Signup Button */}
                <button
                  onClick={onSignupClick}
                  className='px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-lg transition-all duration-300 text-sm font-medium'
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>

        {/* Subtitle */}
        <p className='text-center text-gray-400 text-sm md:text-base max-w-2xl mx-auto'>
          Explore millions of stunning images from Pexels. Search, discover, and download your favorite photos with ease.
        </p>
      </div>
    </header>
  );
}

export default Header;
