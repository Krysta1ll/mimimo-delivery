<script setup lang="ts">
import { ref } from 'vue';
import { PawPrint } from 'lucide-vue-next';
import type { CatId } from '../services/db';

const props = defineProps<{
  activeCatId: CatId;
}>();

const showQuote = ref(false);
const currentQuote = ref('');

const quotes = [
  "在阳光下打盹是正经事。",
  "如果盒子能装下，那它就是我的。",
  "不要问我为什么跑酷，因为我在追逐隐形的忍者。",
  "你的键盘看起来很舒服，借我睡一下。",
  "给点小鱼干，我就让你摸一下肚皮。",
  "在这个家，我是老大，你是铲屎官。",
  "只要眼神够无辜，打翻水杯也没关系。",
  "世界很大，但纸箱更有安全感。"
];

const meow = () => {
  // Simple Meow Sound Effect using Web Audio API
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  // Meow-like frequency ramp
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(props.activeCatId === 'mimimo' ? 400 : 600, audioCtx.currentTime); // Momo has higher pitch
  oscillator.frequency.exponentialRampToValueAtTime(props.activeCatId === 'mimimo' ? 300 : 450, audioCtx.currentTime + 0.3);

  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.3);

  // Show Quote
  const randomIndex = Math.floor(Math.random() * quotes.length);
  currentQuote.value = quotes[randomIndex];
  showQuote.value = true;
  
  // Hide after 3 seconds
  setTimeout(() => {
    showQuote.value = false;
  }, 3000);
};
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-mimimo-gray/50 flex flex-col items-center justify-center text-center relative h-full">
    <h3 class="font-xiaowei text-lg mb-4 text-mimimo-black">猫咪智慧肉垫</h3>
    
    <button 
      @click="meow"
      class="group relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-200 active:scale-95"
      :class="props.activeCatId === 'mimimo' ? 'bg-mimimo-pink/10 hover:bg-mimimo-pink/20' : 'bg-momo-blue/10 hover:bg-momo-blue/20'"
    >
      <PawPrint 
        class="w-12 h-12 transition-transform duration-200 group-hover:scale-110" 
        :class="props.activeCatId === 'mimimo' ? 'text-mimimo-pink' : 'text-momo-blue'"
      />
      
      <!-- Ripple effect circles -->
      <span class="absolute inset-0 rounded-full animate-ping opacity-20"
        :class="props.activeCatId === 'mimimo' ? 'bg-mimimo-pink' : 'bg-momo-blue'"
      ></span>
    </button>

    <div class="h-16 mt-4 flex items-center justify-center w-full">
      <transition name="fade">
        <p 
          v-if="showQuote" 
          class="font-quicksand text-sm italic px-4 py-2 rounded-lg bg-gray-50 text-gray-600"
        >
          "{{ currentQuote }}"
        </p>
        <p v-else class="text-xs text-gray-400">点击肉垫，聆听猫咪教诲...</p>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
