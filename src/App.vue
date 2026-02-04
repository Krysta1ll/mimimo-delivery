<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { liveQuery, type Subscription } from 'dexie';
import { db, type Diary, type CatId } from './services/db';
import MainLayout from './components/MainLayout.vue';
import DiaryCard from './components/DiaryCard.vue';
import DiaryForm from './components/DiaryForm.vue';
import CatDashboard from './components/CatDashboard.vue';
import CatGallery from './components/CatGallery.vue';
import MilestoneList from './components/MilestoneList.vue';
import MeowPad from './components/MeowPad.vue';

const diaries = ref<Diary[]>([]);
const showForm = ref(false);
const activeCatId = ref<CatId>('mimimo');
let subscription: Subscription;

onMounted(() => {
  const observable = liveQuery(() => db.diaries.orderBy('date').reverse().toArray());
  subscription = observable.subscribe({
    next: (result) => {
      diaries.value = result;
    },
    error: (error) => {
      console.error('Database error:', error);
    }
  });
});

onUnmounted(() => {
  if (subscription) {
    subscription.unsubscribe();
  }
});

const filteredDiaries = computed(() => {
  return diaries.value.filter(d => d.catId === activeCatId.value);
});

const handleSaveDiary = async (diaryData: Omit<Diary, 'id'>) => {
  try {
    await db.diaries.add(diaryData);
    showForm.value = false;
    activeCatId.value = diaryData.catId;
  } catch (error) {
    console.error('Failed to add diary:', error);
  }
};
</script>

<template>
  <MainLayout @add-diary="showForm = true">
    <!-- Cat Dashboard -->
    <section class="mb-8">
      <CatDashboard v-model:activeCatId="activeCatId" />
    </section>

    <!-- Photo Gallery -->
    <section class="mb-8">
      <CatGallery :activeCatId="activeCatId" />
    </section>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <!-- Milestones -->
      <section class="md:col-span-2">
        <MilestoneList :activeCatId="activeCatId" />
      </section>
      
      <!-- Interactive Meow Pad -->
      <section class="md:col-span-1">
        <MeowPad :activeCatId="activeCatId" />
      </section>
    </div>

    <!-- Timeline / Diary List -->
    <div class="space-y-4">
      <h3 class="font-xiaowei text-xl text-mimimo-black pl-2 border-l-4" 
          :class="activeCatId === 'mimimo' ? 'border-mimimo-pink' : 'border-momo-blue'">
        {{ activeCatId === 'mimimo' ? '米米莫' : '莫莫' }}的日记本
      </h3>
      
      <div v-if="filteredDiaries.length === 0" class="text-center text-gray-400 py-10 font-quicksand bg-white rounded-2xl border border-gray-100">
        <p>还没有记录哦，快来记录吧！</p>
        <p class="text-sm mt-2">(点击右下角猫爪开始记录)</p>
      </div>

      <div v-else class="grid gap-6 animate-fade-in">
        <DiaryCard 
          v-for="diary in filteredDiaries" 
          :key="diary.id" 
          :diary="diary" 
        />
      </div>
    </div>

    <Teleport to="body">
      <DiaryForm 
        v-if="showForm" 
        :initialCatId="activeCatId"
        @save="handleSaveDiary" 
        @cancel="showForm = false" 
      />
    </Teleport>
  </MainLayout>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
