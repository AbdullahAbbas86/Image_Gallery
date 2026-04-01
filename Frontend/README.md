# 📸 Image Gallery - Responsive Web Application

A beautiful, professional, and fully responsive image gallery application built with **React**, **Tailwind CSS**, and **Vite**. Powered by the **Unsplash API** for unlimited access to high-quality images.

## ✨ Features

✅ **Dynamic Image Fetching** - Seamlessly fetch images from Unsplash API
✅ **Advanced Search & Filter** - Search for images based on keywords with instant results
✅ **Responsive Grid Layout** - Beautiful CSS Grid and Flexbox layout that adapts to all screen sizes
✅ **Image Download** - Download images directly with a single click
✅ **Like/Favorite Images** - Mark your favorite images for quick access
✅ **Share Functionality** - Share images with friends via social media or copy link
✅ **Infinite Scroll** - Load more images with the "Load More" button
✅ **Image Preview** - Hover effects to see image details and photographer information
✅ **Mobile Optimized** - Fully functional and beautiful on mobile, tablet, and desktop
✅ **Dark Theme** - Professional dark mode with gradient backgrounds
✅ **Loading Skeleton** - Beautiful skeleton screens while loading images
✅ **Error Handling** - Graceful error messages for failed requests

## 🎨 Design Features

- **Modern Dark Theme** - Eye-friendly dark interface with primary blue accent colors
- **Smooth Animations** - Hover effects, transitions, and smooth scrolling
- **Professional Typography** - Clean and readable font hierarchy
- **Consistent Color Palette** - Primary blues, dark grays, and white text
- **Adaptive Layout** - Responsive grid that adjusts from 1 column on mobile to 4 columns on desktop
- **Accessibility** - Semantic HTML and ARIA labels for better accessibility

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **API**: Unsplash API

## 📋 Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Application header
│   │   ├── SearchBar.jsx       # Search input and suggestions
│   │   ├── ImageCard.jsx       # Individual image card component
│   │   └── LoadingGrid.jsx     # Skeleton loading component
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles with Tailwind
├── index.html                  # HTML entry point
├── package.json                # Project dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd Frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

Create an optimized production build:

```bash
npm run build
```

The build files will be generated in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 🔑 API Configuration

The application uses the **Unsplash API** for fetching images. The API key is already configured in `src/App.jsx`:

```javascript
const UNSPLASH_API_KEY = 'KW3RbN_YQgKy7Rx_CwdqRQzVRxjfJxc72nkdGrJM5sI';
```

To use your own API key:

1. Sign up at [Unsplash Developer](https://unsplash.com/developers)
2. Create an application to get your API key
3. Replace the `UNSPLASH_API_KEY` in `src/App.jsx`

**API Rate Limits:**
- 50 requests per hour (for development)
- Unlimited requests with a paid plan

## 📱 Responsive Breakpoints

The application is optimized for all screen sizes:

| Device | Breakpoint | Grid Columns |
|--------|-----------|--------------|
| Mobile | < 640px   | 1            |
| Tablet | 640px - 1024px | 2-3      |
| Desktop | > 1024px  | 3-4          |

## 🎯 Key Components

### App.jsx
Main component that manages:
- API calls and data fetching
- Search functionality
- Like/favorite state management
- Download functionality
- Pagination and infinite scroll

### ImageCard.jsx
Individual image card displaying:
- High-quality image preview
- Photographer information
- Image statistics (likes, dimensions)
- Action buttons (download, share, like, open in Unsplash)
- Hover effects and animations

### SearchBar.jsx
Search interface with:
- Text input for custom search
- Popular search suggestions
- Clear input button
- Sticky positioning for easy access

### Header.jsx
Application header with:
- Logo and title
- Application description
- Gradient styling

### LoadingGrid.jsx
Skeleton loading component for:
- Better perceived performance
- Smooth loading experience
- Placeholder animations

## 🎨 Color Scheme

- **Primary Blue**: `#0ea5e9` (accent color for buttons and highlights)
- **Dark BG**: `#111827` (darkest background)
- **Dark Surface**: `#1f2937` (card backgrounds)
- **Text Primary**: `#ffffff` (white)
- **Text Secondary**: `#9ca3af` (light gray)

## 📊 Image Download

Click the download icon on any image card to:
1. Fetch the full-resolution image from Unsplash
2. Convert it to a blob
3. Create a download link
4. Automatically start the download with the image ID as filename

## 💾 State Management

The application uses React Hooks for state management:
- `useState` - For local component state
- `useEffect` - For API calls and side effects
- `useCallback` - For optimized fetch functions

## 🔍 Search Features

- **Real-time Search** - Immediate results as you type
- **Popular Suggestions** - Quick access to common search terms
- **Clear Button** - Easy input cleanup
- **Error Handling** - User-friendly messages for no results

## ⚡ Performance Optimizations

1. **Lazy Loading** - Images load on-demand
2. **Image Optimization** - Using Unsplash's optimized URLs
3. **Code Splitting** - Components are modular
4. **CSS Optimization** - Tailwind purges unused styles
5. **Smooth Animations** - Hardware-accelerated transforms

## 🐛 Troubleshooting

### Images not loading?
- Check your internet connection
- Verify Unsplash API key is valid
- Check browser console for error messages

### Application running slowly?
- Clear browser cache
- Check network tab in DevTools
- Reduce number of images per page in `App.jsx`

### Build issues?
- Delete `node_modules` and `dist` folders
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## 📝 License

This project is open source and available for educational and personal use.

## 🙏 Credits

- **Images**: Powered by [Unsplash](https://unsplash.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Framework**: [React](https://react.dev)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Build Tool**: [Vite](https://vitejs.dev)

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the component documentation
3. Check Unsplash API documentation
4. Review React and Tailwind documentation

---

**Built with ❤️ using React, Tailwind CSS, and Vite**
