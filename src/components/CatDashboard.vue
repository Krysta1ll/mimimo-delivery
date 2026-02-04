<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { Sparkles, MapPin, Fish, RefreshCw } from 'lucide-vue-next';
import type { CatId } from '../services/db';

const props = defineProps<{
  activeCatId: CatId;
}>();

const emit = defineEmits(['update:activeCatId']);

const cats = {
  mimimo: {
    name: 'Mimimo (米米莫)',
    age: '2.5',
    weight: '4.2',
    avatarEmoji: '🐈‍⬛',
    themeColor: 'bg-mimimo-black',
    accentColor: 'text-mimimo-pink',
    location: "Kiki's Bakery, Koriko"
  },
  momo: {
    name: 'Momo (莫莫)',
    age: '1.0',
    weight: '3.5',
    avatarEmoji: '🐈', // Siamese-ish
    themeColor: 'bg-momo-brown',
    accentColor: 'text-momo-blue',
    location: "Momo's Cozy Cushion"
  }
};

const currentCat = computed(() => cats[props.activeCatId]);

const statusList = [
  '正在午睡... 💤',
  '观察窗外的小鸟 🐦',
  '等待投喂小鱼干 🐟',
  '正在巡视领地 🐾',
  '追逐红点点 🔴',
  '在纸箱里发呆 📦'
];

const currentStatus = ref(statusList[0]);

const changeStatus = () => {
  const randomIndex = Math.floor(Math.random() * statusList.length);
  currentStatus.value = statusList[randomIndex];
};

const toggleCat = () => {
  const newId = props.activeCatId === 'mimimo' ? 'momo' : 'mimimo';
  emit('update:activeCatId', newId);
};

onMounted(() => {
  setInterval(changeStatus, 10000);
});
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-mimimo-gray/50 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden transition-all duration-500">
    <!-- Decorative background elements -->
    <div 
      class="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2 transition-colors duration-500"
      :class="props.activeCatId === 'mimimo' ? 'bg-mimimo-pink/10' : 'bg-momo-blue/10'"
    ></div>
    
    <!-- Avatar Area with Switcher -->
    <div class="relative shrink-0 group cursor-pointer" @click="toggleCat">
      <div 
        class="w-24 h-24 rounded-full flex items-center justify-center overflow-hidden border-4 border-mimimo-cream shadow-md transition-colors duration-500 relative z-10"
        :class="currentCat.themeColor"
      >
         <span class="text-4xl transition-transform duration-300 group-hover:scale-110">{{ currentCat.avatarEmoji }}</span>
      </div>
      
      <!-- Switch Indicator -->
      <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <RefreshCw class="w-4 h-4 text-gray-400" />
      </div>

      <div class="absolute bottom-0 right-0 bg-green-400 w-5 h-5 rounded-full border-2 border-white z-20" title="Online"></div>
    </div>

    <!-- Info Area -->
    <div class="text-center sm:text-left flex-1 z-10">
      <div class="flex items-center justify-center sm:justify-start gap-2 mb-1">
        <h2 class="text-2xl font-xiaowei text-mimimo-black transition-all">{{ currentCat.name }}</h2>
        <Sparkles class="w-4 h-4 text-yellow-400 animate-pulse" />
      </div>
      
      <p class="text-sm text-gray-500 font-quicksand mb-3 flex items-center justify-center sm:justify-start gap-1">
        <MapPin class="w-3 h-3" />
        <span>{{ currentCat.location }}</span>
      </p>

      <!-- Status Badge -->
      <div class="inline-flex items-center gap-2 bg-mimimo-cream px-4 py-2 rounded-full border border-mimimo-pink/30 text-mimimo-black font-quicksand text-sm shadow-sm transition-all hover:shadow-md hover:scale-105 cursor-default" @click="changeStatus">
        <Fish class="w-4 h-4" :class="currentCat.accentColor" />
        <span>状态: {{ currentStatus }}</span>
      </div>
    </div>

    <!-- Stats -->
    <div class="flex gap-4 text-center sm:text-right font-quicksand text-sm text-gray-600">
      <div>
        <div class="font-bold text-lg text-mimimo-black">{{ currentCat.age }}</div>
        <div class="text-xs">岁</div>
      </div>
      <div>
        <div class="font-bold text-lg text-mimimo-black">{{ currentCat.weight }}</div>
        <div class="text-xs">kg</div>
      </div>
    </div>
  </div>
</template>
