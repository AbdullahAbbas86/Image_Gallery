import React, { useState } from 'react';
import { Download, Heart, Share2, ExternalLink, Lock, Loader } from 'lucide-react';

function ImageCard({ image, isLiked, onLike, onDownload, isDownloading = false, requiresAuth = false }) {
  const [showDetails, setShowDetails] = useState(false);

  const handleShare = () => {
    const text = `Check out this beautiful image by ${image.user.name}!`;
    const url = image.links.html;

    if (navigator.share) {
      navigator.share({
        title: 'Image Gallery',
        text: text,
        url: url,
      });
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div
      className='group relative overflow-hidden rounded-xl bg-dark-800 border border-dark-700 transition-all duration-300 hover:border-primary-500/50 cursor-pointer'
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      {/* Image Container */}
      <div className='relative overflow-hidden bg-dark-700 aspect-square'>
        <img
          src={image.urls.regular}
          alt={image.alt_description || 'Gallery image'}
          loading='lazy'
          className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
        />

        {/* Gradient Overlay */}
        <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike();
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
            isLiked
              ? 'bg-red-500/80 text-white'
              : 'bg-white/20 text-white hover:bg-white/40'
          }`}
          title={isLiked ? 'Unlike' : 'Like'}
        >
          <Heart className='w-5 h-5' fill={isLiked ? 'currentColor' : 'none'} />
        </button>

        {/* Action Buttons - Show on Hover */}
        {showDetails && (
          <div className='absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 animate-fade-in'>
            {requiresAuth ? (
              // Auth Required Message
              <div className='bg-dark-800/90 backdrop-blur-sm px-6 py-4 rounded-lg text-center border border-primary-500/30'>
                <Lock className='w-8 h-8 text-primary-400 mx-auto mb-2' />
                <p className='text-white font-semibold mb-1'>Sign in to Download</p>
                <p className='text-sm text-gray-300'>
                  Create a free account to download images
                </p>
              </div>
            ) : (
              <>
                {/* Download Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDownload();
                  }}
                  disabled={isDownloading}
                  className={`rounded-full p-3 transition-all duration-300 transform hover:scale-110 shadow-lg flex items-center justify-center ${
                    isDownloading 
                      ? 'bg-gray-500 cursor-not-allowed' 
                      : 'bg-primary-500 hover:bg-primary-600 text-white'
                  }`}
                  title={isDownloading ? 'Downloading...' : 'Download'}
                >
                  {isDownloading ? (
                    <Loader className='w-6 h-6 animate-spin' />
                  ) : (
                    <Download className='w-6 h-6' />
                  )}
                </button>

                {/* Share Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  className='bg-primary-500 hover:bg-primary-600 text-white rounded-full p-3 transition-all duration-300 transform hover:scale-110 shadow-lg flex items-center justify-center'
                  title='Share'
                >
                  <Share2 className='w-6 h-6' />
                </button>

                {/* Open in Pexels */}
                <a
                  href={image.links.html}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={(e) => e.stopPropagation()}
                  className='bg-dark-700/80 hover:bg-dark-600 text-white rounded-full p-3 transition-all duration-300 transform hover:scale-110 shadow-lg flex items-center justify-center'
                  title='View on Pexels'
                >
                  <ExternalLink className='w-6 h-6' />
                </a>
              </>
            )}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className='p-4'>
        {/* Photographer Info */}
        <div className='flex items-center gap-3 mb-3'>
          <img
            src={image.user.profile_image.small}
            alt={image.user.name}
            className='w-8 h-8 rounded-full border border-primary-500/30'
          />
          <div className='flex-1 min-w-0'>
            <p className='text-sm font-medium text-white truncate'>
              {image.user.name}
            </p>
            <p className='text-xs text-gray-400'>@{image.user.username}</p>
          </div>
        </div>

        {/* Image Stats */}
        <div className='flex items-center justify-between text-xs text-gray-400'>
          <span className='flex items-center gap-1'>
            <Heart className='w-3 h-3' />
            {image.likes?.toLocaleString() || '0'}
          </span>
          <span>
            {image.width} × {image.height}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ImageCard;
