<template>
  <div class="bg-white rounded-lg shadow-lg p-6 mb-8">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Generate Design Elements</h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2">
          <label for="keyword" class="block text-sm font-medium text-gray-700 mb-2">
            Keyword / Description
          </label>
          <input
            id="keyword"
            v-model="formData.keyword"
            type="text"
            placeholder="e.g., modern abstract background, minimalist icon"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            :disabled="isLoading"
            required
          />
          <p v-if="errors.keyword" class="mt-1 text-sm text-red-600">{{ errors.keyword }}</p>
        </div>

        <div>
          <label for="format" class="block text-sm font-medium text-gray-700 mb-2">
            File Format
          </label>
          <select
            id="format"
            v-model="formData.format"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            :disabled="isLoading"
          >
            <option value="png">PNG</option>
            <option value="jpg">JPG</option>
          </select>
        </div>

        <div>
          <label for="imageCount" class="block text-sm font-medium text-gray-700 mb-2">
            Number of Images
          </label>
          <input
            id="imageCount"
            v-model.number="formData.imageCount"
            type="number"
            min="1"
            max="20"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            :disabled="isLoading"
          />
        </div>

        <div>
          <label for="imageSize" class="block text-sm font-medium text-gray-700 mb-2">
            Image Size (px)
          </label>
          <input
            id="imageSize"
            v-model="formData.imageSize"
            type="text"
            placeholder="3000x3000"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            :disabled="isLoading"
          />
        </div>

        <div>
          <label for="quality" class="block text-sm font-medium text-gray-700 mb-2">
            Image Quality (DPI)
          </label>
          <select
            id="quality"
            v-model.number="formData.quality"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            :disabled="isLoading"
          >
            <option :value="72">72 DPI (Screen)</option>
            <option :value="150">150 DPI (Standard)</option>
            <option :value="300">300 DPI (Print Quality)</option>
            <option :value="600">600 DPI (High Quality)</option>
          </select>
        </div>
      </div>

      <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
        <p class="text-sm text-red-600">{{ error }}</p>
      </div>

      <button
        type="submit"
        :disabled="isLoading"
        class="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <LoadingSpinner 
          v-if="isLoading" 
          size="sm" 
          color="white" 
          class="mr-2"
        />
        <span>{{ isLoading ? 'Generating...' : 'Generate Images' }}</span>
      </button>
    </form>
  </div>
</template>

<script>
import { ref, reactive } from 'vue';
import LoadingSpinner from './LoadingSpinner.vue';

export default {
  name: 'InputForm',
  components: {
    LoadingSpinner
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    }
  },
  emits: ['generate'],
  setup(props, { emit }) {
    const formData = reactive({
      keyword: '',
      format: 'png',
      imageSize: '3000x3000',
      quality: 300,
      imageCount: 5
    });

    const errors = reactive({
      keyword: ''
    });

    const handleSubmit = () => {
      errors.keyword = '';

      if (!formData.keyword.trim()) {
        errors.keyword = 'Please enter a keyword or description';
        return;
      }

      const [width, height] = formData.imageSize.split('x').map(v => parseInt(v.trim()));
      
      emit('generate', {
        keyword: formData.keyword.trim(),
        format: formData.format,
        width: width || 3000,
        height: height || 3000,
        quality: formData.quality,
        imageCount: formData.imageCount
      });
    };

    return {
      formData,
      errors,
      handleSubmit
    };
  }
};
</script>
