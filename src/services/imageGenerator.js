const API_ENDPOINT = 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1';
const TIMEOUT = 60000;

class ImageGenerator {
  constructor() {
    this.apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  }

  validateApiKey() {
    return this.apiKey && this.apiKey !== 'your_api_key_here';
  }

  async generateImages(prompt, count = 1, options = {}) {
    if (!this.validateApiKey()) {
      throw new Error('HuggingFace API key is missing. Please set VITE_HUGGINGFACE_API_KEY in your .env file.');
    }

    try {
      const images = [];
      for (let i = 0; i < count; i++) {
        const image = await this.generateSingleImage(prompt, options);
        images.push(image);
      }
      return images;
    } catch (error) {
      console.error('Image generation failed:', error);
      throw new Error(`Failed to generate images: ${error.message}`);
    }
  }

  async generateSingleImage(prompt, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            negative_prompt: options.negativePrompt || 'low quality, blurry, distorted, text, watermark',
            num_inference_steps: options.steps || 50,
            guidance_scale: options.guidanceScale || 7.5,
          }
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        if (response.status === 503) {
          await this.delay(2000);
          return this.generateSingleImage(prompt, options);
        }

        let message = `API error: ${response.status} ${response.statusText}`;
        try {
          const errorData = await response.json();
          if (errorData?.error) {
            message = errorData.error;
          }
        } catch (_) {}

        throw new Error(message);
      }

      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout - please try again');
      }
      throw error;
    }
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new ImageGenerator();
