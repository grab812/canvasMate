<template>
  <div class="flex items-center justify-center" :class="overlayClass">
    <div class="relative">
      <div 
        class="border-4 border-t-transparent rounded-full animate-spin"
        :class="[sizeClass, colorClass]"
      ></div>
      <p v-if="message" class="mt-4 text-center" :class="textSizeClass">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['sm', 'md', 'lg'].includes(value)
    },
    message: {
      type: String,
      default: ''
    },
    overlay: {
      type: Boolean,
      default: false
    },
    color: {
      type: String,
      default: 'primary'
    }
  },
  computed: {
    sizeClass() {
      const sizes = {
        sm: 'w-6 h-6',
        md: 'w-12 h-12',
        lg: 'w-16 h-16'
      };
      return sizes[this.size];
    },
    textSizeClass() {
      const sizes = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg'
      };
      return sizes[this.size];
    },
    colorClass() {
      const colors = {
        primary: 'border-primary-500',
        secondary: 'border-secondary-500',
        white: 'border-white'
      };
      return colors[this.color] || colors.primary;
    },
    overlayClass() {
      if (this.overlay) {
        return 'fixed inset-0 bg-black bg-opacity-50 z-50';
      }
      return '';
    }
  }
};
</script>

<style scoped>
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
