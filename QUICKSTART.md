# CanvasMate - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment (Optional)
The app works in **mock mode** by default (no API key needed).

**To use mock mode** (recommended for testing):
- The `.env` file is already configured for mock mode
- No additional setup required!

**To use real AI generation** (optional):
1. Get a free HuggingFace API key at: https://huggingface.co/settings/tokens
2. Edit `.env` file:
   ```env
   VITE_HUGGINGFACE_API_KEY=your_actual_api_key
   VITE_USE_MOCK_GENERATOR=false
   ```

### Step 3: Run the Application
```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

## 🎨 How to Use

1. **Enter a keyword** (e.g., "modern abstract background")
2. **Choose settings**:
   - Format: PNG or JPG
   - Number of images: 1-20
   - Size: default 3000x3000
   - Quality: 72-600 DPI
3. **Click "Generate Images"**
4. **Wait for processing** (images are generated and backgrounds removed)
5. **View results** in the beautiful grid
6. **Download**:
   - Hover over image → Click "Download" (single image)
   - Click "Export All" button (all images as ZIP)

## 📦 Production Build

```bash
npm run build
npm run preview
```

## 🎯 Features in Mock Mode

- ✅ Instant image generation (no waiting)
- ✅ Colorful placeholder images
- ✅ All UI/UX features work perfectly
- ✅ Background removal demonstration
- ✅ Download & export functionality
- ✅ Perfect for testing and development

## 🔥 Features in Real Mode (with API key)

- ✅ AI-generated unique images
- ✅ High-quality Stable Diffusion output
- ✅ Real background removal
- ✅ Production-ready design elements
- ⏱️ Takes 30-60 seconds per batch

## 🆘 Need Help?

Check the full `README.md` for:
- Detailed documentation
- Troubleshooting guide
- Architecture overview
- Deployment instructions
- Browser compatibility

## 🎉 Enjoy Creating!

You're all set! Start generating beautiful design elements now! 🎨✨
