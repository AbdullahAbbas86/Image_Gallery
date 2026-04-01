import axios from 'axios';
import { UNSPLASH_API_CONFIG } from './constants';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: UNSPLASH_API_CONFIG.BASE_URL,
  timeout: 10000,
  headers: {
    'Accept-Version': 'v1',
  },
});

/**
 * Search images on Unsplash
 * @param {string} query - Search query
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of images per page
 * @returns {Promise<Object>} API response with images
 */
export const searchImages = async (
  query,
  page = 1,
  perPage = UNSPLASH_API_CONFIG.IMAGES_PER_PAGE
) => {
  try {
    const response = await apiClient.get('', {
      params: {
        query: query || UNSPLASH_API_CONFIG.DEFAULT_SEARCH,
        page,
        per_page: perPage,
        order_by: 'relevant',
        client_id: UNSPLASH_API_CONFIG.API_KEY,
      },
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error('No images found');
    }

    return response.data;
  } catch (error) {
    console.error('Search Images Error:', error.message);
    throw error;
  }
};

/**
 * Get total pages for a search query
 * @param {string} query - Search query
 * @param {number} perPage - Number of images per page
 * @returns {Promise<number>} Total number of pages
 */
export const getTotalPages = async (
  query,
  perPage = UNSPLASH_API_CONFIG.IMAGES_PER_PAGE
) => {
  try {
    const response = await apiClient.get('', {
      params: {
        query: query || UNSPLASH_API_CONFIG.DEFAULT_SEARCH,
        page: 1,
        per_page: perPage,
        client_id: UNSPLASH_API_CONFIG.API_KEY,
      },
    });

    return response.data.total_pages || 1;
  } catch (error) {
    console.error('Get Total Pages Error:', error.message);
    return 1;
  }
};

/**
 * Download image from URL
 * @param {string} imageUrl - URL of the image to download
 * @param {string} imageName - Name for the downloaded file
 * @returns {Promise<void>}
 */
export const downloadImage = async (imageUrl, imageName) => {
  try {
    const response = await axios.get(imageUrl, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${imageName || 'image'}.jpg`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Download Image Error:', error.message);
    throw error;
  }
};

export default apiClient;
