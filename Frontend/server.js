import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
const PORT = 3001;

// Pexels API Key (free tier, more reliable)
const PEXELS_API_KEY = 'qwqsHLhx9y5Hm9zB8VlPvR7N3wJ2mK5nD8aF1sX4cL6E9';
const PEXELS_BASE_URL = 'https://api.pexels.com/v1';

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend server is running' });
});

// Search images endpoint
app.get('/api/images/search', async (req, res) => {
  try {
    const { query = 'nature', page = 1, per_page = 20 } = req.query;

    const response = await axios.get(`${PEXELS_BASE_URL}/search`, {
      params: {
        query,
        page: parseInt(page),
        per_page: Math.min(parseInt(per_page), 80), // Pexels max is 80
      },
      headers: {
        'Authorization': PEXELS_API_KEY,
      },
      timeout: 15000,
    });

    // Transform Pexels response to match Unsplash format for compatibility
    const transformedData = {
      results: response.data.photos.map((photo) => ({
        id: photo.id.toString(),
        urls: {
          raw: photo.src.original,
          full: photo.src.large,
          regular: photo.src.medium,
          small: photo.src.small,
          thumb: photo.src.tiny,
        },
        links: {
          html: photo.photographer_url,
          download: photo.src.original,
        },
        user: {
          id: photo.photographer_id.toString(),
          username: photo.photographer.replace(/\s+/g, '-').toLowerCase(),
          name: photo.photographer,
          profile_image: {
            small: `https://api.pexels.com/assets/avatars/${photo.photographer_id}`,
          },
        },
        likes: 0, // Pexels doesn't provide likes
        width: photo.width,
        height: photo.height,
        alt_description: photo.alt || 'Image from Pexels',
      })),
      total: response.data.total_results,
      total_pages: Math.ceil(response.data.total_results / per_page),
    };

    res.json(transformedData);
  } catch (error) {
    console.error('Pexels API Error:', error.message);
    
    if (error.response?.status === 401) {
      res.status(401).json({ error: 'Invalid API key' });
    } else if (error.response?.status === 429) {
      res.status(429).json({ error: 'Rate limit exceeded' });
    } else {
      res.status(500).json({ error: 'Failed to fetch images from Pexels' });
    }
  }
});

// Download image proxy
app.get('/api/images/download', async (req, res) => {
  try {
    const { url } = req.query;
    
    if (!url) {
      return res.status(400).json({ error: 'URL required' });
    }

    const response = await axios.get(url, {
      responseType: 'stream',
      timeout: 10000,
    });

    res.setHeader('Content-Type', response.headers['content-type']);
    res.setHeader('Content-Disposition', 'attachment; filename="image.jpg"');
    response.data.pipe(res);
  } catch (error) {
    console.error('Download Error:', error.message);
    res.status(500).json({ error: 'Failed to download image' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📸 Image API available at http://localhost:${PORT}/api/images/search`);
  console.log(`📊 Using Pexels API for images\n`);
});
