import { removeBackground as removeBackgroundLib } from '@imgly/background-removal';

class BackgroundRemover {
  constructor() {
    this.isInitialized = false;
    this.config = {
      publicPath: 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/dist/resources/',
    };
  }

  async initializeRemover() {
    if (this.isInitialized) return;
    this.isInitialized = true;
  }

  async removeBackground(imageData, options = {}) {
    try {
      await this.initializeRemover();

      let imageSource;
      if (typeof imageData === 'string') {
        if (imageData.startsWith('data:')) {
          imageSource = imageData;
        } else {
          const response = await fetch(imageData);
          const blob = await response.blob();
          imageSource = blob;
        }
      } else {
        imageSource = imageData;
      }

      const blob = await removeBackgroundLib(imageSource, {
        ...this.config,
        progress: options.onProgress,
      });

      return URL.createObjectURL(blob);
    } catch (error) {
      console.error('Background removal failed:', error);
      if (options.skipOnError) {
        return imageData;
      }
      throw new Error(`Failed to remove background: ${error.message}`);
    }
  }

  async processBatch(images, options = {}) {
    const results = [];
    const total = images.length;

    for (let i = 0; i < images.length; i++) {
      try {
        if (options.onProgress) {
          options.onProgress({
            current: i + 1,
            total,
            percentage: Math.round(((i + 1) / total) * 100)
          });
        }

        const result = await this.removeBackground(images[i], {
          ...options,
          skipOnError: true
        });
        results.push(result);
      } catch (error) {
        console.error(`Failed to process image ${i + 1}:`, error);
        results.push(images[i]);
      }
    }

    return results;
  }

  revokeObjectURL(url) {
    if (url && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }
}

export default new BackgroundRemover();
