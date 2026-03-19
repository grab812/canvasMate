export function loadImage(source) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    
    if (typeof source === 'string') {
      img.src = source;
    } else if (source instanceof Blob) {
      img.src = URL.createObjectURL(source);
    } else {
      reject(new Error('Unsupported image source type'));
    }
  });
}

export function resizeCanvas(canvas, width, height, maintainAspect = true) {
  const newCanvas = document.createElement('canvas');
  const ctx = newCanvas.getContext('2d');
  
  if (maintainAspect) {
    const aspectRatio = canvas.width / canvas.height;
    if (width / height > aspectRatio) {
      width = height * aspectRatio;
    } else {
      height = width / aspectRatio;
    }
  }
  
  newCanvas.width = width;
  newCanvas.height = height;
  ctx.drawImage(canvas, 0, 0, width, height);
  
  return newCanvas;
}

export function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to convert blob to data URL'));
    reader.readAsDataURL(blob);
  });
}

export async function dataURLToBlob(dataURL) {
  const response = await fetch(dataURL);
  return response.blob();
}

export function validateImageSettings(settings) {
  const errors = [];
  
  if (settings.width && (settings.width < 1 || settings.width > 10000)) {
    errors.push('Width must be between 1 and 10000 pixels');
  }
  
  if (settings.height && (settings.height < 1 || settings.height > 10000)) {
    errors.push('Height must be between 1 and 10000 pixels');
  }
  
  if (settings.quality && (settings.quality < 0 || settings.quality > 1)) {
    errors.push('Quality must be between 0 and 1');
  }
  
  if (settings.format && !['png', 'jpg', 'jpeg'].includes(settings.format.toLowerCase())) {
    errors.push('Format must be PNG or JPG');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

export async function createThumbnail(imageSource, maxSize = 200) {
  const img = await loadImage(imageSource);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  let width = img.width;
  let height = img.height;
  
  if (width > height) {
    if (width > maxSize) {
      height = (height * maxSize) / width;
      width = maxSize;
    }
  } else {
    if (height > maxSize) {
      width = (width * maxSize) / height;
      height = maxSize;
    }
  }
  
  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(img, 0, 0, width, height);
  
  return canvas.toDataURL('image/png');
}

export function calculateOptimalDisplaySize(originalWidth, originalHeight, containerWidth, containerHeight) {
  const widthRatio = containerWidth / originalWidth;
  const heightRatio = containerHeight / originalHeight;
  const ratio = Math.min(widthRatio, heightRatio);
  
  return {
    width: Math.floor(originalWidth * ratio),
    height: Math.floor(originalHeight * ratio),
    scale: ratio
  };
}
