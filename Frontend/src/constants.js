// Unsplash API Configuration
export const UNSPLASH_API_CONFIG = {
  API_KEY: 'KW3RbN_YQgKy7Rx_CwdqRQzVRxjfJxc72nkdGrJM5sI',
  BASE_URL: 'https://api.unsplash.com/search/photos',
  IMAGES_PER_PAGE: 20,
  DEFAULT_SEARCH: 'nature',
};

// UI Constants
export const UI_CONSTANTS = {
  GRID_COLUMNS: {
    MOBILE: 1,
    TABLET: 2,
    LAPTOP: 3,
    DESKTOP: 4,
  },
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 300,
};

// Popular search suggestions
export const SEARCH_SUGGESTIONS = [
  'Nature',
  'Mountains',
  'Ocean',
  'Forest',
  'Sunset',
  'Technology',
  'Architecture',
  'Animals',
  'City',
  'People',
];

// Error messages
export const ERROR_MESSAGES = {
  FETCH_ERROR: 'Failed to fetch images. Please try again later.',
  NO_RESULTS: 'No images found. Try a different search term.',
  DOWNLOAD_ERROR: 'Failed to download image. Please try again.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  IMAGE_DOWNLOADED: 'Image downloaded successfully!',
  LINK_COPIED: 'Link copied to clipboard!',
};
