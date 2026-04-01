# 🔌 API Documentation

## Unsplash API Integration

This application uses the **Unsplash API** to fetch high-quality images. Below is a comprehensive guide to the API endpoints and usage.

## API Configuration

### Base URL
```
https://api.unsplash.com
```

### Authentication
Uses a public API key in client-side headers (development-friendly):
```
client_id: YOUR_API_KEY
```

**Note**: For production apps, consider using server-side authentication.

## Endpoints Used

### 1. Search Photos
**Endpoint**: `GET /search/photos`

**Purpose**: Search for images based on keywords

**Parameters**:
```javascript
{
  query: string,        // Search query (e.g., "nature")
  page: number,         // Page number for pagination (default: 1)
  per_page: number,     // Results per page (1-20, default: 10)
  order_by: string,     // Sort order: "latest" | "relevant" (default: "relevant")
  client_id: string     // Your API key (required)
}
```

**Example Request**:
```javascript
GET https://api.unsplash.com/search/photos?query=nature&page=1&per_page=20&client_id=YOUR_KEY
```

**Response**:
```json
{
  "total": 12345,
  "total_pages": 617,
  "results": [
    {
      "id": "LCcyGlKBUl8",
      "urls": {
        "raw": "https://images.unsplash.com/...",
        "full": "https://images.unsplash.com/...",
        "regular": "https://images.unsplash.com/...",
        "small": "https://images.unsplash.com/...",
        "thumb": "https://images.unsplash.com/..."
      },
      "links": {
        "self": "https://api.unsplash.com/photos/LCcyGlKBUl8",
        "html": "https://unsplash.com/photos/LCcyGlKBUl8",
        "download": "https://unsplash.com/photos/LCcyGlKBUl8/download"
      },
      "user": {
        "id": "NPxSCtNWc0Q",
        "username": "photographer_name",
        "name": "Photographer Name",
        "profile_image": {
          "small": "https://images.unsplash.com/...",
          "medium": "https://images.unsplash.com/...",
          "large": "https://images.unsplash.com/..."
        }
      },
      "likes": 123,
      "width": 3000,
      "height": 2000,
      "alt_description": "Image description"
    }
  ]
}
```

## Service Functions

Located in `src/services/imageService.js`:

### searchImages()
```javascript
const response = await searchImages(query, page, perPage);
// Returns: { total, total_pages, results: [...images] }
```

**Usage**:
```javascript
try {
  const data = await searchImages('nature', 1, 20);
  console.log(data.results); // Array of images
  console.log(data.total_pages); // Total pages available
} catch (error) {
  console.error('Search failed:', error);
}
```

### getTotalPages()
```javascript
const totalPages = await getTotalPages(query, perPage);
// Returns: number of pages
```

**Usage**:
```javascript
const pages = await getTotalPages('ocean', 20);
console.log(pages); // Number of pages for this search
```

### downloadImage()
```javascript
await downloadImage(imageUrl, imageName);
// Downloads image to user's device
```

**Usage**:
```javascript
try {
  await downloadImage('https://images.unsplash.com/...', 'my-image');
} catch (error) {
  console.error('Download failed:', error);
}
```

## Rate Limiting

### Free Tier (Development)
- **50 requests per hour**
- Per-IP limit
- Perfect for development

### Production
- **Unlimited requests**
- Requires paid plan or server-side implementation
- Recommended for production apps

### Headers in Response
```
X-Ratelimit-Limit: 50
X-Ratelimit-Remaining: 49
X-Ratelimit-Reset: 1234567890
```

## Image URLs

Unsplash provides multiple image sizes:

| Type | Purpose | Size |
|------|---------|------|
| `raw` | Original | Full Quality |
| `full` | High Quality | 1920px width (max) |
| `regular` | Standard | 1080px width |
| `small` | Thumbnail | 400px width |
| `thumb` | Preview | 200px width |

**Usage in App**:
```javascript
// Display image
<img src={image.urls.regular} alt={image.alt_description} />

// Download link
<a href={image.links.download}>Download</a>
```

## Error Handling

### Common Errors

#### 401 Unauthorized
```
Invalid or missing API key
```
**Solution**: Check your API key in constants.js

#### 404 Not Found
```
Endpoint or image not found
```
**Solution**: Verify URL structure and query

#### 429 Too Many Requests
```
Rate limit exceeded (50 requests/hour)
```
**Solution**: Implement request queuing or upgrade plan

#### 500 Server Error
```
Unsplash server error
```
**Solution**: Retry after a few seconds

### Error Handling in App
```javascript
try {
  const data = await searchImages('nature', 1, 20);
  // Process data
} catch (error) {
  if (error.response?.status === 401) {
    // Handle auth error
  } else if (error.response?.status === 429) {
    // Handle rate limit
  } else {
    // Handle other errors
  }
}
```

## Getting Your Own API Key

1. Visit [Unsplash Developers](https://unsplash.com/developers)
2. Sign up or log in
3. Create a new application
4. Accept terms and provide app details
5. Copy your Access Key (API Key)
6. Replace in `src/App.jsx`:

```javascript
const UNSPLASH_API_KEY = 'YOUR_ACCESS_KEY_HERE';
```

## API Response Properties

### Image Object
```javascript
{
  id: string,              // Unique image ID
  created_at: string,      // Creation timestamp
  updated_at: string,      // Last update timestamp
  urls: {
    raw: string,           // Original image URL
    full: string,          // Full quality
    regular: string,       // Standard (used in app)
    small: string,         // Small thumbnail
    thumb: string          // Tiny preview
  },
  links: {
    self: string,          // API endpoint
    html: string,          // Unsplash page
    download: string       // Download link
  },
  user: {
    id: string,            // Photographer ID
    username: string,      // Photographer username
    name: string,          // Photographer name
    profile_image: {
      small: string,       // Small profile image
      medium: string,      // Medium profile image
      large: string        // Large profile image
    }
  },
  likes: number,           // Number of likes
  width: number,           // Image width in pixels
  height: number,          // Image height in pixels
  alt_description: string  // Image description
}
```

## Best Practices

1. **Cache Results**: Store search results to avoid duplicate API calls
2. **Handle Errors**: Always wrap API calls in try-catch
3. **Rate Limiting**: Implement request queuing for production
4. **Image Optimization**: Use appropriate image sizes (regular for display)
5. **Server-Side Auth**: Use server-side authentication for production
6. **Pagination**: Implement pagination to manage large datasets

## Example Integration

```javascript
import { searchImages } from './services/imageService';

async function fetchGallery(query) {
  try {
    // Fetch images
    const data = await searchImages(query, 1, 20);
    
    // Process results
    const images = data.results.map(img => ({
      id: img.id,
      src: img.urls.regular,
      photographer: img.user.name,
      url: img.links.html
    }));
    
    // Update state
    setImages(images);
  } catch (error) {
    // Handle error
    setError('Failed to fetch images');
  }
}
```

## Resources

- [Unsplash API Docs](https://unsplash.com/documentation)
- [Unsplash API Reference](https://unsplash.com/napi)
- [Image Parameters Guide](https://unsplash.com/documentation#images)

---

**Happy API integrating! 🚀**
