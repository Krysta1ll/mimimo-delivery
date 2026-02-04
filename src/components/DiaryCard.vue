<script setup lang="ts">
import { computed } from 'vue';
import type { Diary } from '../services/db';

const props = defineProps<{
  diary: Diary;
}>();

const formattedDate = computed(() => {
  return new Date(props.diary.date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

const catTheme = computed(() => {
  return props.diary.catId === 'momo' 
    ? { tag: 'Momo', color: 'bg-momo-blue text-momo-brown', border: 'border-momo-blue/20' }
    : { tag: 'Mimimo', color: 'bg-mimimo-pink text-white', border: 'border-mimimo-pink/20' };
});
</script>

<template>
  <div class="bg-white p-4 shadow-lg rotate-1 hover:rotate-0 transition-transform duration-300 w-full max-w-sm mx-auto rounded-sm border border-gray-100 relative group">
    <!-- Cat Tag -->
    <div 
      class="absolute -top-2 -right-2 px-3 py-1 text-xs font-bold rounded-full transform rotate-12 shadow-sm z-10 font-quicksand"
      :class="catTheme.color"
    >
      {{ catTheme.tag }}
    </div>

    <div class="aspect-square w-full overflow-hidden bg-gray-100 mb-4 rounded-sm">
      <img :src="diary.image" alt="Diary photo" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
    </div>
    <div class="font-quicksand">
      <div class="flex justify-between items-center mb-2">
        <span class="text-2xl animate-bounce-slow">{{ diary.mood }}</span>
        <span class="text-xs text-gray-400 font-xiaowei">{{ formattedDate }}</span>
      </div>
      <p class="text-mimimo-black text-sm leading-relaxed">{{ diary.description }}</p>
    </div>
  </div>
</template>

<style scoped>
div {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 0 2px 0 rgba(0,0,0,0.1);
}

.animate-bounce-slow {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
</style>
