<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { X, Image as ImageIcon } from 'lucide-vue-next';
import type { CatId } from '../services/db';

const props = defineProps<{
  activeCatId: CatId;
}>();

// Dynamically import images from assets
// This uses Vite's glob import feature
const mimimoImages = import.meta.glob('@/assets/albums/mimimo/*.{jpg,jpeg,png,JPG,JPEG,PNG}', { 
  eager: true, 
  query: '?url', 
  import: 'default' 
});
const momoImages = import.meta.glob('@/assets/albums/momo/*.{jpg,jpeg,png,JPG,JPEG,PNG}', { 
  eager: true, 
  query: '?url', 
  import: 'default' 
});

const currentImages = computed(() => {
  const images = props.activeCatId === 'mimimo' ? mimimoImages : momoImages;
  return Object.values(images) as string[];
});

// Randomize layout for "scattered" effect
interface PhotoStyle {
  rotation: number;
  scale: number;
  zIndex: number;
}

const photoStyles = ref<PhotoStyle[]>([]);
const selectedImage = ref<string | null>(null);

const generateStyles = () => {
  photoStyles.value = currentImages.value.map(() => ({
    rotation: Math.random() * 10 - 5, // -5 to 5 degrees
    scale: 0.9 + Math.random() * 0.1, // 0.9 to 1.0
    zIndex: Math.floor(Math.random() * 10)
  }));
};

onMounted(() => {
  generateStyles();
});

// Watch for cat changes to regenerate styles
import { watch } from 'vue';
watch(() => props.activeCatId, () => {
  generateStyles();
});
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-mimimo-gray/50">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-xiaowei text-lg flex items-center gap-2"
          :class="activeCatId === 'mimimo' ? 'text-mimimo-pink' : 'text-momo-blue'">
        <ImageIcon class="w-4 h-4" />
        <span>{{ activeCatId === 'mimimo' ? '米米莫' : '莫莫' }}的私房照</span>
      </h3>
      <span class="text-xs text-gray-400 font-quicksand">{{ currentImages.length }} 张照片</span>
    </div>

    <!-- Scrollable Horizontal Gallery with "Scattered" look -->
    <div v-if="currentImages.length > 0" class="overflow-x-auto pb-8 pt-4 px-2 scrollbar-hide flex gap-4">
      <div 
        v-for="(img, index) in currentImages" 
        :key="img"
        class="flex-shrink-0 w-32 h-32 relative cursor-pointer group transition-transform duration-300 hover:scale-110 hover:z-20 hover:rotate-0"
        :style="{
          transform: `rotate(${photoStyles[index]?.rotation || 0}deg) scale(${photoStyles[index]?.scale || 1})`,
          zIndex: photoStyles[index]?.zIndex || 0
        }"
        @click="selectedImage = img"
      >
        <div class="absolute inset-0 bg-white p-1 shadow-md rounded-sm border border-gray-100">
          <img :src="img" class="w-full h-full object-cover rounded-sm" loading="lazy" />
        </div>
        <!-- Tape effect -->
        <div class="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-3 bg-white/50 backdrop-blur-sm shadow-sm rotate-2"></div>
      </div>
    </div>

    <div v-else class="text-center py-8 text-gray-400 font-quicksand text-sm border-2 border-dashed border-gray-100 rounded-xl">
      <p>还没有照片哦</p>
      <p class="text-xs mt-1">请将照片放入 src/assets/albums/{{ activeCatId }} 文件夹</p>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div 
          v-if="selectedImage" 
          class="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          @click="selectedImage = null"
        >
          <button class="absolute top-4 right-4 text-white/70 hover:text-white p-2">
            <X class="w-8 h-8" />
          </button>
          
          <img 
            :src="selectedImage" 
            class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-zoom-in"
            @click.stop
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.animate-zoom-in {
  animation: zoomIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes zoomIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}
</style>
