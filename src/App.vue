<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
    <header class="bg-white shadow-md">
      <div class="container mx-auto px-4 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-primary-600">CanvasMate</h1>
            <p class="text-sm text-gray-600 mt-1">AI-Powered Design Element Generator</p>
          </div>
          <button
            v-if="generatedImages.length > 0"
            @click="exportAll"
            :disabled="isExporting"
            class="bg-secondary-500 hover:bg-secondary-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="!isExporting" class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <LoadingSpinner v-else size="sm" color="white" class="mr-2" />
            <span>{{ isExporting ? 'Exporting...' : `Export All (${generatedImages.length})` }}</span>
          </button>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <InputForm
        :is-loading="isGenerating"
        :error="error"
        @generate="handleGenerate"
      />

      <div v-if="processingStatus" class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <LoadingSpinner size="sm" class="mr-3" />
            <div>
              <p class="font-medium text-blue-900">{{ processingStatus.message }}</p>
              <p class="text-sm text-blue-700">{{ processingStatus.detail }}</p>
            </div>
          </div>
          <span class="text-2xl font-bold text-blue-600">{{ processingStatus.percentage }}%</span>
        </div>
        <div class="mt-3 bg-blue-200 rounded-full h-2 overflow-hidden">
          <div 
            class="bg-blue-600 h-full transition-all duration-300"
            :style="{ width: `${processingStatus.percentage}%` }"
          ></div>
        </div>
      </div>

      <ImageGrid
        :images="generatedImages"
        :is-loading="isGenerating"
        @download-image="handleDownloadImage"
      />
    </main>

    <footer class="bg-white border-t border-gray-200 mt-16">
      <div class="container mx-auto px-4 py-6">
        <div class="text-center text-sm text-gray-600">
          <p>CanvasMate - Free & Open Source Design Element Generator</p>
          <p class="mt-1">Powered by Stable Diffusion & Vue 3</p>
        </div>
      </div>
    </footer>

    <LoadingSpinner
      v-if="showOverlay"
      overlay
      size="lg"
      message="Processing images..."
    />
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import InputForm from './components/InputForm.vue';
import ImageGrid from './components/ImageGrid.vue';
import LoadingSpinner from './components/LoadingSpinner.vue';
import imageGenerator from './services/imageGenerator.js';
import backgroundRemover from './services/backgroundRemover.js';
import exportService from './services/exportService.js';

export default {
  name: 'App',
  components: {
    InputForm,
    ImageGrid,
    LoadingSpinner
  },
  setup() {
    const generatedImages = ref([]);
    const isGenerating = ref(false);
    const isExporting = ref(false);
    const showOverlay = ref(false);
    const error = ref('');
    const processingStatus = ref(null);
    const currentSettings = reactive({
      format: 'png',
      width: 3000,
      height: 3000,
      quality: 300
    });

    const handleGenerate = async (settings) => {
      error.value = '';
      isGenerating.value = true;
      processingStatus.value = null;

      Object.assign(currentSettings, settings);

      try {
        generatedImages.value = [];

        processingStatus.value = {
          message: 'Generating images...',
          detail: `Creating ${settings.imageCount} images`,
          percentage: 0
        };

        const images = await imageGenerator.generateImages(
          settings.keyword,
          settings.imageCount
        );

        processingStatus.value = {
          message: 'Removing backgrounds...',
          detail: 'Processing images for transparency',
          percentage: 50
        };

        const processedImages = [];
        for (let i = 0; i < images.length; i++) {
          try {
            const processed = await backgroundRemover.removeBackground(images[i], {
              skipOnError: true,
              onProgress: (progress) => {
                const baseProgress = 50 + (i * 50 / images.length);
                const imageProgress = (progress.percentage / 100) * (50 / images.length);
                processingStatus.value = {
                  message: 'Removing backgrounds...',
                  detail: `Processing image ${i + 1} of ${images.length}`,
                  percentage: Math.round(baseProgress + imageProgress)
                };
              }
            });

            processedImages.push({
              url: processed,
              originalUrl: images[i],
              timestamp: Date.now(),
              index: i
            });
          } catch (err) {
            console.error(`Failed to process image ${i + 1}:`, err);
            processedImages.push({
              url: images[i],
              originalUrl: images[i],
              timestamp: Date.now(),
              index: i
            });
          }
        }

        generatedImages.value = processedImages;
        processingStatus.value = null;
      } catch (err) {
        console.error('Generation failed:', err);
        error.value = err.message || 'Failed to generate images. Please try again.';
      } finally {
        isGenerating.value = false;
      }
    };

    const handleDownloadImage = async ({ image, index }) => {
      try {
        const filename = `design-element-${index + 1}`;
        await exportService.downloadSingleImage(
          image.url,
          filename,
          currentSettings.format,
          0.95
        );
      } catch (err) {
        console.error('Download failed:', err);
        error.value = 'Failed to download image. Please try again.';
      }
    };

    const exportAll = async () => {
      if (generatedImages.value.length === 0) return;

      isExporting.value = true;
      error.value = '';

      try {
        const imageUrls = generatedImages.value.map(img => img.url);
        await exportService.downloadAllAsZip(imageUrls, {
          format: currentSettings.format,
          quality: 0.95
        });
      } catch (err) {
        console.error('Export failed:', err);
        error.value = 'Failed to export images. Please try again.';
      } finally {
        isExporting.value = false;
      }
    };

    return {
      generatedImages,
      isGenerating,
      isExporting,
      showOverlay,
      error,
      processingStatus,
      handleGenerate,
      handleDownloadImage,
      exportAll
    };
  }
};
</script>

<style>
#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
