# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### Installation Issues

#### Problem: npm install fails
**Error**: `npm ERR! code ERESOLVE` or `npm ERR! ERESOLVE unable to resolve dependency tree`

**Solution**:
```powershell
# Option 1: Clear npm cache
npm cache clean --force

# Option 2: Use legacy peer deps
npm install --legacy-peer-deps

# Option 3: Delete and reinstall
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json
npm install
```

---

#### Problem: Node version incompatibility
**Error**: `Node v12.x is not supported`

**Solution**:
```powershell
# Check your Node version
node --version

# Update Node from https://nodejs.org/
# Recommended: Node 16+ or latest LTS
```

---

### Development Server Issues

#### Problem: Port 5173 already in use
**Error**: `Port 5173 is already in use`

**Solution**:
```powershell
# Option 1: Use different port
npm run dev -- --port 5174

# Option 2: Kill process using port
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Option 3: Close conflicting application
# Check for other dev servers or apps using port 5173
```

---

#### Problem: Server won't start
**Error**: `Failed to start development server`

**Solution**:
```powershell
# Clear vite cache
Remove-Item .vite -Recurse -Force

# Reinstall dependencies
npm install

# Try again
npm run dev
```

---

### API & Data Issues

#### Problem: Images not loading
**Error**: No images displayed or blank cards

**Solutions**:

1. **Check API Key**:
   - Verify API key in `src/App.jsx`
   - Get new key from [unsplash.com/developers](https://unsplash.com/developers)

2. **Check Internet Connection**:
   ```powershell
   # Test connectivity
   ping api.unsplash.com
   ```

3. **Check Rate Limit**:
   - Free tier: 50 requests/hour
   - Check browser DevTools Network tab
   - Look for 429 status codes

4. **Check CORS**:
   - Open DevTools (F12)
   - Check Console for CORS errors
   - Unsplash API should allow cross-origin requests

---

#### Problem: API returns 401 Unauthorized
**Error**: `401 Unauthorized` in console

**Solution**:
1. Verify API key is correct in `src/App.jsx`
2. Ensure API key has the correct permissions
3. Create a new API key from Unsplash dashboard

---

#### Problem: Search returns no results
**Error**: "No images found. Try a different search term."

**Solutions**:
1. **Try different search term**: Some terms might have fewer results
2. **Check spelling**: Typos in search query
3. **Check API rate limit**: Free tier has 50 requests/hour
4. **Try popular searches**: Nature, Mountains, Ocean usually have results

---

### Performance Issues

#### Problem: Slow loading
**Symptoms**: Takes long time to load images or navigate

**Solutions**:

1. **Clear Browser Cache**:
   ```
   Ctrl + Shift + Delete (Windows/Linux)
   Cmd + Shift + Delete (Mac)
   ```

2. **Check Network Speed**:
   - Use DevTools Network tab
   - Check image sizes being downloaded

3. **Close Heavy Programs**:
   - Close other browser tabs
   - Close heavy applications
   - Check disk space

4. **Check Internet**:
   - Test speed at speedtest.net
   - Try on different network
   - Restart router

---

#### Problem: Images lag when scrolling
**Symptoms**: Slow, janky scrolling when viewing images

**Solutions**:

1. **Reduce Images Per Page**:
   ```javascript
   // In src/constants.js
   IMAGES_PER_PAGE: 15, // Reduce from 20
   ```

2. **Use Smaller Image Size**:
   ```javascript
   // In src/components/ImageCard.jsx
   src={image.urls.small}  // Use small instead of regular
   ```

3. **Enable Hardware Acceleration**:
   - In Chrome: Settings > Advanced > System > Hardware Acceleration (on)

---

### Build Issues

#### Problem: npm run build fails
**Error**: Build process errors

**Solutions**:

1. **Check for syntax errors**:
   ```
   Look for red squiggles in IDE
   Check file: src/App.jsx, src/components/**
   ```

2. **Clear dist folder**:
   ```powershell
   Remove-Item dist -Recurse -Force
   npm run build
   ```

3. **Check Tailwind config**:
   - Verify `tailwind.config.js` syntax
   - Check for typos in content paths

---

#### Problem: Build succeeds but app doesn't work
**Symptoms**: `npm run preview` shows blank page or errors

**Solutions**:

1. **Check dist/index.html**:
   - Verify assets are loaded
   - Check relative paths

2. **Test in production**:
   ```powershell
   npm run build
   npm run preview
   # Visit http://localhost:4173
   ```

3. **Check browser console**:
   - F12 > Console tab
   - Look for error messages
   - Check Network tab for failed requests

---

### Component Issues

#### Problem: Search not working
**Symptoms**: Search bar doesn't find images

**Solutions**:

1. **Check input**: Make sure you're typing in the search box
2. **Press Enter**: Submit the search form
3. **Check API**:
   - Open Network tab (F12)
   - Search for something
   - Look for API request in network
   - Check response status

---

#### Problem: Download button not working
**Symptoms**: Clicking download doesn't download image

**Solutions**:

1. **Check permissions**: Browser needs download permission
   - Allow downloads in browser settings

2. **Check pop-up blocker**: 
   - Disable pop-up blocker for this site

3. **Check image URL**:
   - Verify image URL is valid
   - Try opening image URL directly in browser

4. **Check console for errors**:
   - F12 > Console
   - Look for download error messages

---

#### Problem: Like button not working
**Symptoms**: Heart button doesn't toggle

**Solutions**:

1. **Clear browser cache**: `Ctrl + Shift + Delete`
2. **Refresh page**: `F5` or `Ctrl + R`
3. **Check JavaScript**: Open DevTools Console (F12)
4. **Restart browser**: Close all tabs and reopen

---

### Styling Issues

#### Problem: Tailwind styles not applying
**Symptoms**: Page looks unstyled or plain

**Solutions**:

1. **Rebuild Tailwind**:
   ```powershell
   npm run dev
   # Wait for build to complete
   ```

2. **Check Tailwind config**:
   ```javascript
   // In tailwind.config.js, verify content paths
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ],
   ```

3. **Clear browser cache**: `Ctrl + Shift + Delete`

4. **Restart dev server**:
   ```powershell
   # Stop: Ctrl + C
   npm run dev
   ```

---

#### Problem: Colors not matching design
**Symptoms**: Colors look different from expected

**Solutions**:

1. **Check color codes in tailwind.config.js**:
   ```javascript
   primary: {
     500: '#0ea5e9',  // Primary color
   }
   ```

2. **Clear browser cache**: `Ctrl + Shift + Delete`

3. **Check display settings**:
   - Monitor color accuracy
   - Adjust display brightness
   - Check color profiles

---

### Browser Compatibility

#### Problem: App doesn't work in Internet Explorer
**Note**: IE11 is deprecated - use modern browsers

**Solutions**:
- Use Chrome, Firefox, Safari, or Edge
- Update to latest browser version

---

### Database/Storage Issues

#### Problem: Favorites not saved after refresh
**Note**: This is by design - favorites only persist during session

**Solution**: To keep favorites:
1. Implement localStorage in `App.jsx`:
   ```javascript
   useEffect(() => {
     localStorage.setItem('liked', JSON.stringify(likedImages));
   }, [likedImages]);
   ```

2. Or implement backend API with database

---

## Debug Mode

### Enable Detailed Logging

Add to `src/App.jsx`:

```javascript
const DEBUG = true;

const fetchImages = useCallback(async (query, pageNum = 1) => {
  if (DEBUG) console.log('Fetching:', { query, pageNum });
  try {
    const response = await axios.get(UNSPLASH_API_URL, {...});
    if (DEBUG) console.log('Response:', response.data);
    // ... rest of code
  } catch (err) {
    if (DEBUG) console.error('Error:', err.response?.data || err.message);
  }
}, []);
```

### Check Network Requests

1. Open DevTools: F12
2. Go to Network tab
3. Refresh page: F5
4. Look for API requests:
   - Should see GET requests to `api.unsplash.com`
   - Check status: should be 200
   - Check response: should contain image data

---

## Getting Help

1. **Check Logs**: DevTools Console (F12)
2. **Search Errors**: Google the error message
3. **Check Documentation**:
   - README.md in this project
   - React docs: https://react.dev
   - Tailwind docs: https://tailwindcss.com
   - Unsplash API: https://unsplash.com/documentation

4. **Review Code**: Check components and services for issues

---

## Performance Optimization Tips

1. **Reduce IMAGES_PER_PAGE**: Fewer images = faster load
2. **Use smaller images**: Use `small` size instead of `regular`
3. **Implement caching**: Store results locally
4. **Lazy load images**: Load as user scrolls
5. **Optimize bundle**: Use dynamic imports if needed

---

**Still stuck? Try restarting:**
```powershell
# Kill dev server
Ctrl + C

# Clear everything
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json
npm cache clean --force

# Fresh install
npm install
npm run dev
```

---

**Good luck! 🚀**
