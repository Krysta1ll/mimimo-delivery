<script setup lang="ts">
import { ref } from 'vue';
import { Download, Upload, Settings, X, CheckCircle, AlertCircle } from 'lucide-vue-next';
import { useFileDialog } from '@vueuse/core';
import { db } from '../services/db';

const isOpen = ref(false);
const message = ref('');
const isError = ref(false);

const { open, onChange } = useFileDialog({
  accept: 'application/json',
  multiple: false,
});

// Export Data
const handleExport = async () => {
  try {
    const diaries = await db.diaries.toArray();
    const milestones = await db.milestones.toArray();
    
    const data = {
      version: 1,
      timestamp: new Date().toISOString(),
      diaries,
      milestones
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `mimimo-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showMessage('备份已下载！请妥善保存。', false);
  } catch (error) {
    console.error(error);
    showMessage('导出失败，请重试。', true);
  }
};

// Import Data
onChange(async (files) => {
  if (!files || files.length === 0) return;
  
  const file = files[0];
  const reader = new FileReader();
  
  reader.onload = async (e) => {
    try {
      const json = e.target?.result as string;
      const data = JSON.parse(json);
      
      if (!data.diaries && !data.milestones) {
        throw new Error('Invalid backup file');
      }

      await db.transaction('rw', db.diaries, db.milestones, async () => {
        // Option 1: Clear existing data before import? 
        // Let's keep it additive but prevent duplicate IDs if possible, 
        // actually Dexie will handle primary keys. 
        // For simplicity in this "backup/restore" context, let's clear and restore 
        // OR just bulkPut to overwrite existing IDs.
        
        // Strategy: bulkPut to update existing items by ID, add new ones.
        if (data.diaries?.length) await db.diaries.bulkPut(data.diaries);
        if (data.milestones?.length) await db.milestones.bulkPut(data.milestones);
      });

      showMessage('数据恢复成功！刷新页面即可生效。', false);
      setTimeout(() => {
        window.location.reload();
      }, 1500);
      
    } catch (error) {
      console.error(error);
      showMessage('文件格式错误或数据损坏。', true);
    }
  };
  
  reader.readAsText(file);
});

const showMessage = (msg: string, error: boolean) => {
  message.value = msg;
  isError.value = error;
  setTimeout(() => {
    message.value = '';
  }, 3000);
};
</script>

<template>
  <div>
    <!-- Trigger Button -->
    <button 
      @click="isOpen = true"
      class="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
      title="数据备份与恢复"
    >
      <Settings class="w-5 h-5" />
    </button>

    <!-- Modal -->
    <Teleport to="body">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div class="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-float-in relative">
          <!-- Header -->
          <div class="bg-mimimo-black p-4 flex justify-between items-center text-white">
            <h3 class="font-xiaowei text-lg">数据备份</h3>
            <button @click="isOpen = false" class="hover:bg-white/20 p-1 rounded-full transition-colors">
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-6">
            <p class="text-sm text-gray-500 font-quicksand leading-relaxed">
              照片和日记目前保存在您的浏览器中。为了防止数据丢失（如清理缓存或更换设备），建议定期导出备份。
            </p>

            <div class="grid gap-4">
              <button 
                @click="handleExport"
                class="flex items-center justify-center gap-3 w-full py-3 rounded-xl border-2 border-mimimo-black bg-mimimo-black text-white font-bold hover:bg-gray-800 transition-colors"
              >
                <Download class="w-5 h-5" />
                <span>导出备份文件</span>
              </button>

              <button 
                @click="open()"
                class="flex items-center justify-center gap-3 w-full py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-bold hover:border-mimimo-black hover:text-mimimo-black transition-colors"
              >
                <Upload class="w-5 h-5" />
                <span>恢复备份文件</span>
              </button>
            </div>

            <!-- Message Toast inside Modal -->
            <transition name="fade">
              <div v-if="message" class="flex items-center gap-2 text-sm justify-center p-2 rounded-lg" :class="isError ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'">
                <AlertCircle v-if="isError" class="w-4 h-4" />
                <CheckCircle v-else class="w-4 h-4" />
                <span>{{ message }}</span>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.animate-float-in {
  animation: float-in 0.3s ease-out;
}

@keyframes float-in {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
