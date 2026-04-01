# 🚀 Quick Setup Guide

## Step 1: Navigate to the Project Directory

Open PowerShell or Command Prompt and navigate to the Frontend folder:

```powershell
cd "C:\Users\Abdullah Abbas\Desktop\Image gallery\Frontend"
```

## Step 2: Install Dependencies

Install all required npm packages:

```powershell
npm install
```

This will download and install:
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Axios (HTTP client)
- Lucide React (icons)

**⏱️ This may take a few minutes depending on your internet connection**

## Step 3: Start Development Server

Run the development server:

```powershell
npm run dev
```

You should see output like:
```
VITE v5.0.8  ready in 245 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

## Step 4: Open in Browser

Open your browser and navigate to: `http://localhost:5173/`

The application will automatically reload when you make changes to the code.

## Step 5: Start Using the Application

1. **Search Images**: Type in the search bar to find images
2. **Click Suggestions**: Use the popular search suggestions for quick access
3. **Hover Effects**: Hover over images to see action buttons
4. **Download**: Click the download icon to save images
5. **Like Images**: Click the heart icon to mark favorites
6. **Share**: Use the share button to share images
7. **Load More**: Click "Load More" to fetch additional images

## 📦 Build for Production

When ready to deploy, create a production build:

```powershell
npm run build
```

This creates optimized files in the `dist` folder.

## 🔍 Project Structure

```
Frontend/
├── src/
│   ├── components/          # React components
│   ├── services/            # API services
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global styles
│   ├── constants.js         # Configuration constants
│   └── utils.js             # Utility functions
├── index.html               # HTML entry point
├── package.json             # Dependencies & scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── README.md                # Full documentation
```

## 🎨 Customization

### Change Primary Color

Edit `tailwind.config.js` and modify the primary colors:

```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR_HERE',
    600: '#DARKER_SHADE',
    // ... other colors
  }
}
```

### Modify Images Per Page

Edit `src/constants.js`:

```javascript
IMAGES_PER_PAGE: 30, // Change from 20 to 30
```

### Update Unsplash API Key

Replace the API key in `src/App.jsx`:

```javascript
const UNSPLASH_API_KEY = 'YOUR_API_KEY_HERE';
```

## 🐛 Common Issues

### Port 5173 Already in Use?

If port 5173 is used, Vite will try 5174, 5175, etc. Check the terminal output.

### npm install fails?

Try clearing npm cache:

```powershell
npm cache clean --force
npm install
```

### Images not loading?

- Check your internet connection
- Verify Unsplash API is accessible
- Check browser DevTools Console (F12) for errors
- Verify API key in src/App.jsx

### Slow performance?

- Clear browser cache (Ctrl+Shift+Delete)
- Close other heavy applications
- Check network speed
- Reduce IMAGES_PER_PAGE in constants.js

## 📱 Testing on Mobile

To access your app from another device on the same network:

1. Find your computer's IP address:
   ```powershell
   ipconfig
   ```

2. Note the "IPv4 Address" (e.g., 192.168.x.x)

3. On the other device, open: `http://192.168.x.x:5173/`

## 🌐 Deploy to Production

### Using Vercel (Recommended)

1. Push code to GitHub
2. Connect GitHub to Vercel
3. Select the `Frontend` folder as root
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Deploy!

### Using Netlify

1. Push code to GitHub
2. Connect GitHub to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

## 📚 Next Steps

1. **Explore the code** - Understand how each component works
2. **Customize styles** - Make it match your brand
3. **Add features** - Like user accounts, collections, etc.
4. **Optimize** - Add image caching, service workers, etc.
5. **Deploy** - Share your app with the world

## 📞 Need Help?

- Check README.md for complete documentation
- Review individual component files
- Check browser DevTools Console for errors
- Visit React documentation: https://react.dev
- Visit Tailwind documentation: https://tailwindcss.com

---

**Happy coding! 🎉**
