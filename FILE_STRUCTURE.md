# 📁 CanvasMate - Complete File Structure

## Project Tree

```
canvasMate/
│
├── 📄 package.json                    # Dependencies & npm scripts
├── 📄 package-lock.json               # Locked dependency versions
├── 📄 vite.config.js                  # Vite build configuration
├── 📄 tailwind.config.js              # Tailwind CSS theme customization
├── 📄 postcss.config.js               # PostCSS plugins configuration
├── 📄 .gitignore                      # Git ignore rules
├── 📄 .env                            # Environment variables (configured for mock mode)
├── 📄 .env.example                    # Environment template
├── 📄 index.html                      # Main HTML entry point
│
├── 📚 README.md                       # Complete documentation
├── 📚 QUICKSTART.md                   # 3-step quick start guide
├── 📚 PROJECT_SUMMARY.md              # Implementation summary
├── 📚 FILE_STRUCTURE.md               # This file
│
├── 📦 node_modules/                   # Dependencies (auto-generated)
│   └── (145 packages)
│
├── 🏗️ dist/                           # Production build output (generated)
│   ├── index.html
│   └── assets/
│       ├── *.js
│       ├── *.css
│       └── *.wasm
│
└── 📂 src/                            # Source code
    │
    ├── 📄 main.js                     # Application entry point
    ├── 📄 App.vue                     # Main Vue component
    │
    ├── 📂 components/                 # Vue components
    │   ├── InputForm.vue              # User input form component
    │   ├── ImageGrid.vue              # Instagram-style grid component
    │   └── LoadingSpinner.vue         # Reusable loading spinner
    │
    ├── 📂 services/                   # Business logic services
    │   ├── imageGenerator.js          # Image generation (HF API + mock)
    │   ├── backgroundRemover.js       # Background removal service
    │   └── exportService.js           # Download & export functionality
    │
    ├── 📂 utils/                      # Utility functions
    │   └── imageProcessor.js          # Image manipulation helpers
    │
    └── 📂 assets/                     # Static assets
        └── 📂 styles/
            └── main.css               # Global CSS & Tailwind imports
```

---

## File Descriptions

### 📋 Configuration Files

| File | Purpose | Size |
|------|---------|------|
| `package.json` | Project metadata, dependencies, scripts | ~600 lines |
| `vite.config.js` | Vite development & build settings | ~20 lines |
| `tailwind.config.js` | Custom Tailwind theme & colors | ~25 lines |
| `postcss.config.js` | PostCSS plugin configuration | ~7 lines |
| `.env` | Environment variables (API keys, flags) | ~10 lines |
| `.gitignore` | Git exclusions | ~30 lines |
| `index.html` | HTML template with meta tags | ~15 lines |

### 📚 Documentation Files

| File | Purpose | Lines |
|------|---------|-------|
| `README.md` | Complete documentation & guide | ~700 lines |
| `QUICKSTART.md` | Quick 3-step setup guide | ~80 lines |
| `PROJECT_SUMMARY.md` | Implementation overview | ~400 lines |
| `FILE_STRUCTURE.md` | This file structure guide | ~200 lines |

### 🎨 Vue Components (src/components/)

| Component | Purpose | Lines | Props | Emits |
|-----------|---------|-------|-------|-------|
| `InputForm.vue` | User input form | ~160 | isLoading, error | generate |
| `ImageGrid.vue` | Image display grid | ~140 | images, isLoading | download-image |
| `LoadingSpinner.vue` | Loading indicator | ~80 | size, message, overlay, color | - |

### 🔧 Service Modules (src/services/)

| Service | Purpose | Lines | Key Methods |
|---------|---------|-------|-------------|
| `imageGenerator.js` | Image generation | ~140 | generateImages, generateSingleImage, createMockImage |
| `backgroundRemover.js` | Background removal | ~80 | removeBackground, processBatch, initializeRemover |
| `exportService.js` | Export & download | ~120 | downloadSingleImage, downloadAllAsZip, convertFormat |

### 🛠️ Utility Modules (src/utils/)

| Utility | Purpose | Lines | Key Functions |
|---------|---------|-------|---------------|
| `imageProcessor.js` | Image helpers | ~130 | loadImage, resizeCanvas, blobToDataURL, validateImageSettings |

### 🎯 Main Application Files (src/)

| File | Purpose | Lines | Key Features |
|------|---------|-------|--------------|
| `App.vue` | Main component | ~180 | State management, workflow orchestration, error handling |
| `main.js` | Entry point | ~5 | Vue app creation & mounting |
| `assets/styles/main.css` | Global styles | ~30 | Tailwind imports, CSS variables, custom utilities |

---

## Code Organization Principles

### 1. Separation of Concerns
- **Components**: UI and user interaction
- **Services**: Business logic and external APIs
- **Utils**: Helper functions and utilities
- **Assets**: Static resources and styles

### 2. Component Hierarchy
```
App.vue (Container)
├── InputForm.vue (Input)
│   └── LoadingSpinner.vue (UI)
├── ImageGrid.vue (Display)
│   └── LoadingSpinner.vue (UI)
└── LoadingSpinner.vue (Global)
```

### 3. Data Flow
```
User Input → InputForm → App.vue → Services → Components → UI Update
```

### 4. Service Layer Architecture
```
App.vue
├── calls → imageGenerator.generateImages()
├── calls → backgroundRemover.removeBackground()
└── calls → exportService.downloadAllAsZip()
```

---

## Key File Contents Summary

### 📄 package.json
```json
{
  "dependencies": {
    "vue": "^3.4.21",
    "jszip": "^3.10.1",
    "file-saver": "^2.0.5",
    "@imgly/background-removal": "^1.4.5"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 📄 .env
```env
VITE_HUGGINGFACE_API_KEY=your_api_key_here
VITE_USE_MOCK_GENERATOR=true
VITE_IMAGES_PER_GENERATION=5
```

### 📄 tailwind.config.js
```javascript
theme: {
  extend: {
    colors: {
      primary: { 500: '#0ea5e9' },
      secondary: { 500: '#8b5cf6' }
    }
  }
}
```

---

## Build Output (dist/)

After running `npm run build`:

```
dist/
├── index.html                        # Main HTML file
├── assets/
│   ├── index-[hash].js              # Main application bundle
│   ├── vendor-[hash].js             # Vue.js bundle
│   ├── utils-[hash].js              # JSZip & FileSaver
│   ├── index-[hash].css             # Compiled Tailwind CSS
│   ├── ort.bundle.min-[hash].mjs    # ONNX Runtime (background removal)
│   └── *.wasm                       # WebAssembly models
```

**Total Build Size**: ~1.1 MB (optimized with gzip)

---

## File Dependencies Graph

```
index.html
└── src/main.js
    ├── imports → src/App.vue
    │   ├── imports → components/InputForm.vue
    │   │   └── imports → components/LoadingSpinner.vue
    │   ├── imports → components/ImageGrid.vue
    │   │   └── imports → components/LoadingSpinner.vue
    │   ├── imports → services/imageGenerator.js
    │   ├── imports → services/backgroundRemover.js
    │   │   └── imports → @imgly/background-removal
    │   └── imports → services/exportService.js
    │       ├── imports → jszip
    │       └── imports → file-saver
    └── imports → assets/styles/main.css
        └── @tailwind directives
```

---

## Lines of Code Statistics

| Category | Files | Lines | Percentage |
|----------|-------|-------|------------|
| Vue Components | 3 | ~380 | 22% |
| Services | 3 | ~340 | 20% |
| Utils | 1 | ~130 | 8% |
| Configuration | 7 | ~120 | 7% |
| Documentation | 4 | ~1,380 | 43% |
| **Total** | **18** | **~2,350** | **100%** |

---

## Development Workflow Files

### Created at Project Init
- package.json
- vite.config.js
- tailwind.config.js
- postcss.config.js
- .gitignore
- index.html

### Created During Development
- All src/ files
- All component files
- All service files
- .env

### Created During Build
- dist/ directory
- node_modules/ (from npm install)

### Created for Documentation
- README.md
- QUICKSTART.md
- PROJECT_SUMMARY.md
- FILE_STRUCTURE.md

---

## Git Tracked vs Ignored

### ✅ Tracked (Version Control)
- All src/ files
- All configuration files
- All documentation files
- .env.example (template)
- package.json & package-lock.json

### ❌ Ignored (.gitignore)
- node_modules/
- dist/
- .env (contains secrets)
- *.log files
- OS-specific files (.DS_Store)

---

## File Modification Frequency

### Never Modified (After Creation)
- index.html
- postcss.config.js
- .gitignore
- main.js

### Rarely Modified
- vite.config.js
- tailwind.config.js
- package.json
- .env

### Frequently Modified (Development)
- src/App.vue
- src/components/*.vue
- src/services/*.js

---

## Recommended File Reading Order

For new developers understanding the codebase:

1. **Start Here**: README.md (overview)
2. **Configuration**: package.json → vite.config.js
3. **Entry Point**: src/main.js → index.html
4. **Main App**: src/App.vue
5. **Components**: 
   - LoadingSpinner.vue (simplest)
   - InputForm.vue
   - ImageGrid.vue (most complex)
6. **Services**:
   - imageGenerator.js (understand API integration)
   - backgroundRemover.js (ML integration)
   - exportService.js (file handling)
7. **Utilities**: imageProcessor.js

---

## Quick File Access Commands

### View File Content
```bash
# View main app
cat src/App.vue

# View service
cat src/services/imageGenerator.js

# View component
cat src/components/InputForm.vue
```

### Edit Files
```bash
# Edit configuration
nano .env

# Edit component
code src/components/ImageGrid.vue

# Edit service
code src/services/backgroundRemover.js
```

### Search in Files
```bash
# Find all TODOs
grep -r "TODO" src/

# Find specific function
grep -r "generateImages" src/

# Find component usage
grep -r "LoadingSpinner" src/
```

---

**🎯 This structure provides a clean, maintainable, and scalable foundation for the CanvasMate application!**
