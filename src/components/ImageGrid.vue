<template>
  <div class="py-8">
    <div v-if="images.length === 0 && !isLoading" class="text-center py-16">
      <svg class="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 class="mt-4 text-lg font-medium text-gray-900">No images yet</h3>
      <p class="mt-2 text-sm text-gray-500">Enter a keyword and click generate to create design elements</p>
    </div>

    <div v-if="isLoading && images.length === 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div v-for="i in 8" :key="`skeleton-${i}`" class="bg-gray-200 rounded-lg animate-pulse aspect-square"></div>
    </div>

    <div v-if="images.length > 0" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="(image, index) in visibleImages"
          :key="index"
          class="group relative bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl"
        >
          <div class="aspect-square">
            <img
              :src="image.url"
              :alt="`Generated image ${index + 1}`"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-200 flex items-center justify-center">
            <button
              @click="downloadImage(image, index)"
              class="opacity-0 group-hover:opacity-100 bg-white text-primary-600 px-4 py-2 rounded-lg font-medium transition-opacity duration-200 hover:bg-primary-50"
            >
              Download
            </button>
          </div>

          <div v-if="image.isProcessing" class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <LoadingSpinner size="md" color="white" message="Processing..." />
          </div>
        </div>
      </div>

      <div v-if="hasMore" class="text-center">
        <button
          @click="loadMore"
          class="bg-secondary-500 hover:bg-secondary-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
        >
          Load More ({{ remainingCount }} remaining)
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue';
import LoadingSpinner from './LoadingSpinner.vue';

export default {
  name: 'ImageGrid',
  components: {
    LoadingSpinner
  },
  props: {
    images: {
      type: Array,
      default: () => []
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['download-image'],
  setup(props, { emit }) {
    const visibleCount = ref(10);
    const incrementCount = 5;

    watch(
      () => props.images,
      () => {
        visibleCount.value = 10;
      }
    );

    const visibleImages = computed(() => {
      return props.images.slice(0, visibleCount.value);
    });

    const hasMore = computed(() => {
      return props.images.length > visibleCount.value;
    });

    const remainingCount = computed(() => {
      return props.images.length - visibleCount.value;
    });

    const loadMore = () => {
      visibleCount.value += incrementCount;
    };

    const downloadImage = (image, index) => {
      emit('download-image', { image, index });
    };

    return {
      visibleImages,
      hasMore,
      remainingCount,
      loadMore,
      downloadImage
    };
  }
};
</script>

<style scoped>
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
