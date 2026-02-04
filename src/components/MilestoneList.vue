<script setup lang="ts">
import { ref, computed } from 'vue';
import { liveQuery } from 'dexie';
import { useObservable } from '@vueuse/rxjs';
import { Plus, Flag } from 'lucide-vue-next';
import { db, type CatId, type Milestone } from '../services/db';

const props = defineProps<{
  activeCatId: CatId;
}>();

const newMilestoneTitle = ref('');
const showAddInput = ref(false);

// Reactive query for milestones
const milestones = useObservable<Milestone[]>(
  liveQuery(() => db.milestones.where('catId').equals(props.activeCatId).sortBy('date')) as any
);

const themeColor = computed(() => {
  return props.activeCatId === 'mimimo' ? 'text-mimimo-pink border-mimimo-pink' : 'text-momo-blue border-momo-blue';
});

const bgColor = computed(() => {
  return props.activeCatId === 'mimimo' ? 'bg-mimimo-pink' : 'bg-momo-blue';
});

const addMilestone = async () => {
  if (!newMilestoneTitle.value.trim()) return;

  try {
    await db.milestones.add({
      catId: props.activeCatId,
      title: newMilestoneTitle.value,
      date: new Date(),
      icon: '🚩'
    });
    newMilestoneTitle.value = '';
    showAddInput.value = false;
  } catch (error) {
    console.error('Failed to add milestone:', error);
  }
};

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  });
};
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-mimimo-gray/50">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-xiaowei text-lg flex items-center gap-2">
        <Flag class="w-4 h-4" :class="themeColor" />
        <span>成长里程碑</span>
      </h3>
      <button 
        @click="showAddInput = !showAddInput"
        class="p-1 rounded-full hover:bg-gray-100 transition-colors"
      >
        <Plus class="w-4 h-4 text-gray-400" />
      </button>
    </div>

    <!-- Add Input -->
    <div v-if="showAddInput" class="mb-4 animate-fade-in">
      <input 
        v-model="newMilestoneTitle"
        @keyup.enter="addMilestone"
        type="text" 
        placeholder="记录重要时刻..." 
        class="w-full text-sm p-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 font-quicksand"
        :class="themeColor"
      />
    </div>

    <!-- Timeline -->
    <div class="relative pl-4 border-l-2 border-gray-100 space-y-6">
      <div v-if="!milestones || milestones.length === 0" class="text-xs text-gray-400 font-quicksand pl-2">
        还没有记录里程碑哦~
      </div>

      <div 
        v-for="ms in milestones" 
        :key="ms.id"
        class="relative pl-4 group"
      >
        <!-- Dot -->
        <div 
          class="absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-125"
          :class="bgColor"
        ></div>
        
        <!-- Content -->
        <div class="font-quicksand">
          <div class="text-sm text-mimimo-black font-bold">{{ ms.title }}</div>
          <div class="text-xs text-gray-400">{{ formatDate(ms.date) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
