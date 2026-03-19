import JSZip from 'jszip';
import { saveAs } from 'file-saver';

class ExportService {
  async downloadSingleImage(imageData, filename, format = 'png', quality = 0.95) {
    try {
      const blob = await this.convertToBlob(imageData, format, quality);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${filename}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Failed to download image:', error);
      throw new Error(`Download failed: ${error.message}`);
    }
  }

  async downloadAllAsZip(images, settings = {}) {
    try {
      const zip = new JSZip();
      const format = settings.format || 'png';
      const quality = settings.quality || 0.95;
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);

      for (let i = 0; i < images.length; i++) {
        const blob = await this.convertToBlob(images[i], format, quality);
        const filename = `design-element-${i + 1}.${format}`;
        zip.file(filename, blob);
      }

      const content = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 }
      });

      saveAs(content, `canvasmate-export-${timestamp}.zip`);
    } catch (error) {
      console.error('Failed to create ZIP:', error);
      throw new Error(`ZIP creation failed: ${error.message}`);
    }
  }

  async convertToBlob(imageData, format, quality) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');

        if (format === 'jpg' || format === 'jpeg') {
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to convert image to blob'));
            }
          },
          `image/${format === 'jpg' ? 'jpeg' : format}`,
          quality
        );
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      if (typeof imageData === 'string') {
        img.src = imageData;
      } else {
        img.src = URL.createObjectURL(imageData);
      }
    });
  }

  async resizeImage(imageData, width, height) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          if (blob) {
            resolve(URL.createObjectURL(blob));
          } else {
            reject(new Error('Failed to resize image'));
          }
        });
      };

      img.onerror = () => reject(new Error('Failed to load image for resizing'));
      img.src = imageData;
    });
  }

  convertFormat(imageData, targetFormat, quality = 0.95) {
    return this.convertToBlob(imageData, targetFormat, quality);
  }
}

export default new ExportService();
