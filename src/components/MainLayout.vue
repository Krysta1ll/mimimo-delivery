<script setup lang="ts">
import { PawPrint, Cat } from 'lucide-vue-next';
import DataBackup from './DataBackup.vue';

defineEmits(['add-diary', 'cat-click']);
</script>

<template>
  <div class="min-h-screen bg-mimimo-cream relative overflow-hidden flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
    <!-- Cat Ear Header -->
    <header class="relative z-10 bg-mimimo-black text-white pt-4 pb-4 px-6 shadow-md rounded-b-[2rem]">
      <!- Cat Ears Decoration (CSS/SVG) -->
      <div class="absolute -top-4 left-10 w-8 h-8 bg-mimimo-black rotate-45 transform origin-bottom-left rounded-sm"></div>
      <div class="absolute -top-4 right-10 w-8 h-8 bg-mimimo-black -rotate-45 transform origin-bottom-right rounded-sm"></div>
      
      <div class="flex items-center justify-between max-w-2xl mx-auto relative">
        <div class="flex items-center space-x-3">
          <div class="bg-white p-1.5 rounded-full">
             <Cat class="w-6 h-6 text-mimimo-black" />
          </div>
          <h1 class="text-xl font-xiaowei tracking-wide">米米莫的黑猫宅急送</h1>
        </div>
        
        <!-- Right Side: Backup & Decoration -->
        <div class="flex items-center gap-2">
          <DataBackup />
          <!-- Decorative Paw -->
          <PawPrint class="w-5 h-5 text-mimimo-gray opacity-50 rotate-12" />
        </div>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-1 overflow-y-auto p-6 relative">
      <div class="max-w-2xl mx-auto space-y-8 pb-20">
        <slot></slot>
      </div>
    </main>

    <!-- Floating Add Button -->
    <button 
      @click="$emit('add-diary')"
      class="fixed bottom-6 right-6 bg-mimimo-pink hover:bg-mimimo-pink-hover text-white p-4 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 hover:-rotate-12 flex items-center justify-center z-50 group"
      aria-label="Add Diary"
    >
      <PawPrint class="w-8 h-8 group-hover:animate-bounce" />
    </button>
  </div>
</template>

<style scoped>
/* Custom scrollbar for webkit */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background-color: #E0E0E0;
  border-radius: 20px;
}
</style>
