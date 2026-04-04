import React, { useState, useEffect, useCallback } from 'react';
import { Search, Download, Heart, Share2, Loader } from 'lucide-react';
import axios from 'axios';
import ImageCard from './components/ImageCard';
import SearchBar from './components/SearchBar';
import Header from './components/Header';
import LoadingGrid from './components/LoadingGrid';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';
import './index.css';

function App() {
  const [images, setImages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('nature');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [likedImages, setLikedImages] = useState([]);
  const [downloadingId, setDownloadingId] = useState(null);
  const [notification, setNotification] = useState(null);
  
  // Auth states
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  // Backend API Configuration
  const BACKEND_API_URL = 'http://localhost:3001/api/images/search';

  // Initialize demo user on first load
  useEffect(() => {
    // Load current user from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // Create demo user if doesn't exist
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (!users.some((u) => u.email === 'demo@example.com')) {
      const demoUser = {
        id: '1',
        fullName: 'Demo User',
        email: 'demo@example.com',
        password: 'demo123',
      };
      users.push(demoUser);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, []);

  // Show notification
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch images from Backend API (with retry logic)
  const fetchImages = useCallback(async (query, pageNum = 1, retries = 2) => {
    try {
      setLoading(true);
      setError(null);
      
      const searchQuery = query?.trim() || 'nature';
      
      try {
        const response = await axios.get(BACKEND_API_URL, {
          params: {
            query: searchQuery,
            page: pageNum,
            per_page: 20,
          },
          timeout: 15000,
          headers: {
            'Accept': 'application/json',
          },
        });

        if (!response.data.results || response.data.results.length === 0) {
          setError('No images found. Try a different search term.');
          setImages([]);
        } else {
          setImages(pageNum === 1 ? response.data.results : [...images, ...response.data.results]);
          setTotalPages(response.data.total_pages || 0);
        }
      } catch (err) {
        // Retry on network errors
        if (retries > 0 && (err.code === 'ECONNABORTED' || err.message.includes('Network'))) {
          console.log('Retrying request...');
          await new Promise(resolve => setTimeout(resolve, 1000));
          return fetchImages(query, pageNum, retries - 1);
        }
        throw err;
      }
    } catch (err) {
      console.error('API Error Details:', {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data,
      });
      
      if (err.response?.status === 401) {
        setError('Invalid API key. Retrying...');
        setTimeout(() => setError(null), 2000);
      } else if (err.response?.status === 429) {
        setError('Rate limit exceeded. Please wait a moment and try again.');
      } else if (err.code === 'ECONNABORTED') {
        setError('Request timeout. Please check your internet connection.');
      } else if (err.message.includes('Network Error')) {
        setError('Cannot connect to backend server. Make sure it\'s running on port 3001.');
      } else {
        setError('Failed to fetch images. Please try again later.');
      }
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, [images]);

  // Initial load
  useEffect(() => {
    fetchImages(searchQuery, 1);
    setPage(1);
  }, []);

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1);
    setImages([]);
    window.scrollTo(0, 0); // Scroll to top when switching categories
    fetchImages(query, 1);
  };

  // Handle load more
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchImages(searchQuery, nextPage);
  };

  // Handle like toggle
  const toggleLike = (imageId) => {
    setLikedImages((prev) =>
      prev.includes(imageId) ? prev.filter((id) => id !== imageId) : [...prev, imageId]
    );
  };

  // Handle login
  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  // Handle signup
  const handleSignup = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  // Handle logout
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  // Handle download - requires authentication
  const handleDownload = async (imageUrl, imageName, imageId) => {
    // Check if user is logged in
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }

    setDownloadingId(imageId);
    showNotification('Downloading image...', 'info');

    try {
      const response = await axios.get(imageUrl, { 
        responseType: 'blob',
        timeout: 30000,
        onDownloadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          console.log(`Download Progress: ${percentCompleted}%`);
        }
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${imageName || 'image'}.jpg`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      showNotification('Image downloaded successfully!', 'success');
    } catch (err) {
      console.error('Download error:', err);
      showNotification('Failed to download image. Try again.', 'error');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900'>
      {/* Header with Auth */}
      <Header
        currentUser={currentUser}
        onLoginClick={() => setShowLoginModal(true)}
        onSignupClick={() => setShowSignupModal(true)}
        onLogout={handleLogout}
      />

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Error Message */}
      {error && (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
          <div className='bg-red-900/20 border border-red-500/30 rounded-lg p-4 flex items-center gap-3'>
            <div className='w-2 h-2 bg-red-500 rounded-full'></div>
            <p className='text-red-200'>{error}</p>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className='fixed top-4 right-4 z-50'>
          <div className={`px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 ${
            notification.type === 'success' ? 'bg-green-900/80 text-green-200' :
            notification.type === 'error' ? 'bg-red-900/80 text-red-200' :
            'bg-blue-900/80 text-blue-200'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              notification.type === 'success' ? 'bg-green-400' :
              notification.type === 'error' ? 'bg-red-400' :
              'bg-blue-400'
            }`}></div>
            <p>{notification.message}</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        {/* Image Grid */}
        {loading && images.length === 0 ? (
          <LoadingGrid />
        ) : (
          <>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6'>
              {images.map((image) => (
                <ImageCard
                  key={image.id}
                  image={image}
                  isLiked={likedImages.includes(image.id)}
                  onLike={() => toggleLike(image.id)}
                  onDownload={() => handleDownload(image.links.download, image.id, image.id)}
                  isDownloading={downloadingId === image.id}
                  requiresAuth={!currentUser}
                />
              ))}
            </div>

            {/* Load More Button */}
            {images.length > 0 && page < totalPages && (
              <div className='mt-12 flex justify-center'>
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className='px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'
                >
                  {loading ? (
                    <>
                      <Loader className='w-5 h-5 animate-spin' />
                      Loading...
                    </>
                  ) : (
                    'Load More'
                  )}
                </button>
              </div>
            )}

            {/* End of results message */}
            {page >= totalPages && images.length > 0 && (
              <div className='mt-12 text-center'>
                <p className='text-gray-400'>You've reached the end of results</p>
              </div>
            )}
          </>
        )}

        {/* Empty state */}
        {!loading && images.length === 0 && !error && (
          <div className='text-center py-16'>
            <Search className='w-16 h-16 mx-auto text-primary-500/30 mb-4' />
            <p className='text-gray-400'>Start searching for images above</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className='bg-dark-900/50 border-t border-dark-700 mt-20 py-8'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm'>
          <p>Image Gallery powered by Pexels API</p>
          <p className='mt-2'>© 2026 Image Gallery. All rights reserved.</p>
        </div>
      </footer>

      {/* Auth Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
        onSignupClick={() => {
          setShowLoginModal(false);
          setShowSignupModal(true);
        }}
      />

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        onSignup={handleSignup}
      />
    </div>
  );
}

export default App;
