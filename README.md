# CanvasMate - Design Element Generator

![CanvasMate](https://img.shields.io/badge/Vue-3.x-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Status](https://img.shields.io/badge/status-active-success)

A fully responsive Vue 3 web application for automatically generating design elements with transparent backgrounds for Miricanvas. Built with modern web technologies and using only free, open-source solutions.

## ✨ Features

- 🎨 **AI-Powered Image Generation** - Generate design elements using Stable Diffusion via HuggingFace API
- 🖼️ **Automatic Background Removal** - Client-side background removal for transparent PNGs
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
- 🎯 **Instagram-Style Grid** - Beautiful, modern image grid layout with hover effects
- 📦 **Batch Export** - Download all generated images as a ZIP file
- 🔄 **Load More Functionality** - Initially shows 10 images, load 5 more at a time
- 🎛️ **Customizable Settings** - Control format (PNG/JPG), size, quality, and number of images
- 🚀 **Mock Mode** - Works without API keys for development and testing
- 💯 **100% Free** - No paid APIs or services required

## 🛠️ Tech Stack

- **Frontend Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Image Generation**: HuggingFace Inference API (Stable Diffusion)
- **Background Removal**: @imgly/background-removal
- **Export**: JSZip & FileSaver.js
- **Language**: JavaScript (ES6+)

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16.x or higher)
- **npm** (version 7.x or higher) or **yarn**
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- *Optional*: HuggingFace API key (free tier available)

## 🚀 Installation

### 1. Clone or Download the Repository

```bash
cd canvasMate
```

### 2. Install Dependencies

```bash
npm install
```

or if you prefer yarn:

```bash
yarn install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root by copying the example:

```bash
copy .env.example .env
```

Edit the `.env` file with your settings:

```env
# HuggingFace API Configuration (Optional)
VITE_HUGGINGFACE_API_KEY=your_api_key_here

# Use mock generator when true (no API key required)
VITE_USE_MOCK_GENERATOR=true

# Number of images to generate per request
VITE_IMAGES_PER_GENERATION=5
```

#### Getting a HuggingFace API Key (Optional, but Recommended)

1. Visit [HuggingFace](https://huggingface.co/)
2. Create a free account
3. Go to Settings → Access Tokens
4. Create a new token with "read" permissions
5. Copy the token to your `.env` file

**Note**: The app works in mock mode without an API key, generating placeholder images for testing.

### 4. Run Development Server

```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### 6. Preview Production Build

```bash
npm run preview
```

## 📖 Usage Guide

### Basic Workflow

1. **Enter Keywords**: Type a description of the design element you want (e.g., "modern abstract background", "minimalist icon")

2. **Configure Settings**:
   - **File Format**: Choose between PNG (with transparency) or JPG
   - **Number of Images**: Select how many images to generate (1-20)
   - **Image Size**: Set target dimensions (default: 3000x3000)
   - **Image Quality**: Choose DPI (72, 150, 300, or 600)

3. **Generate**: Click the "Generate Images" button

4. **Wait for Processing**:
   - Images are generated using AI
   - Backgrounds are automatically removed
   - Progress is shown in real-time

5. **View Results**: Images appear in a responsive grid layout

6. **Load More**: Click "Load More" to reveal additional images (5 at a time)

7. **Download**:
   - **Single Image**: Hover over an image and click "Download"
   - **All Images**: Click "Export All" in the header to download a ZIP file

### Mock Mode (Development)

If you set `VITE_USE_MOCK_GENERATOR=true` or don't provide a HuggingFace API key:

- The app generates colorful placeholder images
- No external API calls are made
- Perfect for testing UI/UX and functionality
- Instant generation (no waiting)

### Real Mode (Production)

With a valid HuggingFace API key:

- Real AI-generated images using Stable Diffusion
- High-quality, unique design elements
- Background removal applied automatically
- May take 30-60 seconds per batch depending on API load

## 🏗️ Project Structure

```
canvasMate/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── main.css           # Global styles & Tailwind imports
│   ├── components/
│   │   ├── InputForm.vue          # Form for user inputs
│   │   ├── ImageGrid.vue          # Instagram-style grid layout
│   │   └── LoadingSpinner.vue     # Reusable loading component
│   ├── services/
│   │   ├── imageGenerator.js      # Image generation (HF API & mock)
│   │   ├── backgroundRemover.js   # Background removal service
│   │   └── exportService.js       # Export & download functionality
│   ├── utils/
│   │   └── imageProcessor.js      # Image manipulation utilities
│   ├── App.vue                    # Main application component
│   └── main.js                    # Application entry point
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore rules
├── index.html                     # HTML entry point
├── package.json                   # Dependencies & scripts
├── postcss.config.js              # PostCSS configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── vite.config.js                 # Vite build configuration
└── README.md                      # This file
```

## 🎨 Architecture Overview

### Component Hierarchy

```
App.vue (Main Container)
├── InputForm.vue (User Input)
│   └── LoadingSpinner.vue (Button Loading)
├── ImageGrid.vue (Display Images)
│   └── LoadingSpinner.vue (Processing Status)
└── LoadingSpinner.vue (Global Overlay)
```

### Data Flow

```
User Input → InputForm → App.vue → Image Generator Service
                                 ↓
                          Background Remover Service
                                 ↓
                            ImageGrid Component
                                 ↓
                          Export Service (Download)
```

### Service Layer

- **imageGenerator.js**: Abstracts image generation with provider pattern
  - HuggingFace API integration
  - Mock generator for testing
  - Retry logic for rate limiting
  
- **backgroundRemover.js**: Client-side ML-based background removal
  - Uses @imgly/background-removal library
  - Batch processing support
  - Progress tracking
  
- **exportService.js**: Handle downloads and exports
  - Single image download
  - Batch ZIP export
  - Format conversion (PNG/JPG)

## ⚙️ Configuration

### Tailwind Theme Customization

Edit `tailwind.config.js` to customize colors and breakpoints:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0ea5e9',  // Main brand color
        600: '#0284c7',
      },
      secondary: {
        500: '#8b5cf6',
        600: '#7c3aed',
      }
    }
  }
}
```

### Vite Configuration

Modify `vite.config.js` for build optimization:

```javascript
export default defineConfig({
  server: {
    port: 3000,      // Development server port
    open: true       // Auto-open browser
  },
  build: {
    sourcemap: false // Disable sourcemaps in production
  }
})
```

## 🔧 Troubleshooting

### Issue: Images Not Generating

**Solution**:
- Check if `VITE_HUGGINGFACE_API_KEY` is set correctly
- Verify your HuggingFace token has "read" permissions
- Try enabling mock mode: `VITE_USE_MOCK_GENERATOR=true`
- Check browser console for error messages

### Issue: Background Removal Failing

**Solution**:
- Background removal requires modern browsers with WebAssembly support
- Clear browser cache and reload
- Check browser console for ML model loading errors
- Ensure stable internet connection (model downloads on first use)

### Issue: Download Not Working

**Solution**:
- Check browser popup blocker settings
- Ensure browser allows automatic downloads
- Try downloading a single image first
- Check available disk space for ZIP exports

### Issue: Slow Performance

**Solution**:
- Reduce number of images per generation
- Use lower DPI settings (72 or 150)
- Close other browser tabs
- Background removal is CPU-intensive; be patient

### Issue: Responsive Layout Issues

**Solution**:
- Clear browser cache
- Check if Tailwind CSS is loaded (inspect element styles)
- Try different screen sizes or browsers
- Verify `postcss.config.js` is configured correctly

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | 90+     | ✅ Fully Supported |
| Firefox | 88+     | ✅ Fully Supported |
| Safari  | 14+     | ✅ Fully Supported |
| Edge    | 90+     | ✅ Fully Supported |

**Requirements**:
- ES6+ JavaScript support
- WebAssembly support (for background removal)
- Fetch API support
- Canvas API support

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column grid)
- **Tablet**: 640px - 1024px (2 column grid)
- **Desktop**: 1024px - 1536px (3 column grid)
- **Large Desktop**: > 1536px (4 column grid)

## 🚀 Deployment

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Configure environment variables in Netlify dashboard

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Add environment variables in Vercel dashboard

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 🔮 Future Enhancements

- [ ] Add image editing capabilities (crop, rotate, filters)
- [ ] Implement user authentication and image history
- [ ] Add more image generation providers (Replicate, StabilityAI)
- [ ] Implement advanced prompt engineering tools
- [ ] Add collaborative features (share, collaborate)
- [ ] Direct integration with Miricanvas API
- [ ] Add template library for common design elements
- [ ] Implement image variation generation
- [ ] Batch prompt processing from CSV/text file
- [ ] Progressive Web App (PWA) features
- [ ] Dark mode support
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Vue.js Team** - For the amazing framework
- **HuggingFace** - For providing free AI model APIs
- **@imgly Team** - For the background removal library
- **Tailwind CSS** - For the utility-first CSS framework
- **Stability AI** - For Stable Diffusion models

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search existing GitHub issues
3. Create a new issue with detailed information
4. Join our community discussions

## 🎉 Success Criteria

✅ Application runs without any paid API dependencies  
✅ Fully responsive on mobile, tablet, and desktop  
✅ Successfully generates images using free APIs  
✅ Automatically removes backgrounds and creates transparent PNGs  
✅ Instagram-style grid with load-more functionality works correctly  
✅ Batch download creates ZIP with all images  
✅ Clean, modern UI with proper loading and error states  
✅ Complete documentation for local setup  
✅ Modular, maintainable code structure  

---

**Built with ❤️ using Vue 3, Vite, and Tailwind CSS**

Happy Designing! 🎨
