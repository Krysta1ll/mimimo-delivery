<script setup lang="ts">
import { ref } from 'vue';
import { Camera, X, Cat } from 'lucide-vue-next';
import { useFileDialog } from '@vueuse/core';
import type { CatId } from '../services/db';

const props = defineProps<{
  initialCatId: CatId;
}>();

const emit = defineEmits(['save', 'cancel']);

const description = ref('');
const mood = ref('😺');
const imagePreview = ref<string | null>(null);
const selectedCatId = ref<CatId>(props.initialCatId);

const moods = ['😺', '😽', '😻', '😼', '🙀', '😿', '😹', '💤', '🐟'];

const { open, onChange } = useFileDialog({
  accept: 'image/*',
  multiple: false,
});

onChange((files) => {
  if (files && files.length > 0) {
    const file = files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }
});

const handleSubmit = () => {
  if (!imagePreview.value) return; // Must have an image
  
  emit('save', {
    catId: selectedCatId.value,
    description: description.value,
    mood: mood.value,
    image: imagePreview.value,
    date: new Date()
  });
};
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
    <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-float-in">
      <!-- Header -->
      <div 
        class="p-4 flex justify-between items-center text-white transition-colors duration-300"
        :class="selectedCatId === 'mimimo' ? 'bg-mimimo-pink' : 'bg-momo-blue'"
      >
        <h2 class="font-xiaowei text-xl tracking-wider">新的{{ selectedCatId === 'mimimo' ? '黑猫' : '暹罗' }}日记</h2>
        <button @click="$emit('cancel')" class="hover:bg-white/20 p-1 rounded-full transition-colors">
          <X class="w-6 h-6" />
        </button>
      </div>

      <div class="p-6 space-y-6">
        <!-- Cat Selector -->
        <div class="flex gap-4 justify-center">
           <button 
             @click="selectedCatId = 'mimimo'"
             class="flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2"
             :class="selectedCatId === 'mimimo' ? 'border-mimimo-pink bg-mimimo-pink/10' : 'border-transparent opacity-50 hover:opacity-100'"
           >
             <div class="w-12 h-12 bg-mimimo-black rounded-full flex items-center justify-center text-2xl shadow-sm">🐈‍⬛</div>
             <span class="text-xs font-bold text-mimimo-black">米米莫</span>
           </button>
           
           <button 
             @click="selectedCatId = 'momo'"
             class="flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2"
             :class="selectedCatId === 'momo' ? 'border-momo-blue bg-momo-blue/10' : 'border-transparent opacity-50 hover:opacity-100'"
           >
             <div class="w-12 h-12 bg-momo-brown rounded-full flex items-center justify-center text-2xl shadow-sm">🐈</div>
             <span class="text-xs font-bold text-mimimo-black">莫莫</span>
           </button>
        </div>

        <!-- Image Upload -->
        <div 
          @click="open()"
          class="aspect-video w-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors group relative overflow-hidden"
          :class="selectedCatId === 'mimimo' ? 'border-mimimo-pink/50 hover:border-mimimo-pink' : 'border-momo-blue/50 hover:border-momo-blue'"
        >
          <img v-if="imagePreview" :src="imagePreview" class="absolute inset-0 w-full h-full object-cover" />
          <div v-else class="text-center p-4 flex flex-col items-center">
            <div class="bg-white p-3 rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
              <Camera 
                class="w-6 h-6"
                :class="selectedCatId === 'mimimo' ? 'text-mimimo-pink' : 'text-momo-blue'" 
              />
            </div>
            <span class="text-sm text-gray-500 font-quicksand">点击上传照片</span>
          </div>
        </div>

        <!-- Mood Selector -->
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2 font-quicksand">今天的心情</label>
          <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              v-for="m in moods"
              :key="m"
              @click="mood = m"
              :class="[
                'text-2xl p-2 rounded-xl transition-all hover:bg-mimimo-cream',
                mood === m 
                  ? (selectedCatId === 'mimimo' ? 'bg-mimimo-pink/20 ring-mimimo-pink/50' : 'bg-momo-blue/20 ring-momo-blue/50') + ' scale-110 shadow-sm ring-2' 
                  : 'grayscale hover:grayscale-0'
              ]"
            >
              {{ m }}
            </button>
          </div>
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2 font-quicksand">发生了什么？</label>
          <textarea
            v-model="description"
            rows="3"
            class="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 outline-none resize-none font-quicksand text-mimimo-black transition-colors"
            :class="selectedCatId === 'mimimo' ? 'focus:border-mimimo-pink focus:ring-mimimo-pink/20' : 'focus:border-momo-blue focus:ring-momo-blue/20'"
            :placeholder="selectedCatId === 'mimimo' ? '米米莫今天...' : '莫莫今天...'"
          ></textarea>
        </div>

        <!-- Actions -->
        <button
          @click="handleSubmit"
          :disabled="!imagePreview"
          class="w-full text-white py-3 rounded-xl font-bold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg"
          :class="selectedCatId === 'mimimo' ? 'bg-mimimo-black hover:bg-gray-800' : 'bg-momo-brown hover:bg-stone-700'"
        >
          记录下来
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-float-in {
  animation: float-in 0.3s ease-out;
}

@keyframes float-in {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
