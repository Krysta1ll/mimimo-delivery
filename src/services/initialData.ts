import type { CatId } from './db';

export interface StaticDiary {
  catId: CatId;
  image: string; // Base64 or URL
  description: string;
  mood: string;
  date: string; // YYYY-MM-DD format
}

export interface StaticMilestone {
  catId: CatId;
  title: string;
  date: string; // YYYY-MM-DD format
  icon: string;
}

// 提示：如果你想使用本地图片，可以这样导入：
// import myPhoto from '@/assets/albums/mimimo/1.jpg';
// 然后在 image 字段中使用 myPhoto

// 在这里添加你想直接写在代码里的日记
export const initialDiaries: StaticDiary[] = [
  {
    catId: 'mimimo',
    date: '2024-02-04',
    mood: '📝',
    description: '通过代码添加的第一篇日记！刷新页面也不会消失哦。',
    image: '' 
  }
];

// 在这里添加你想直接写在代码里的里程碑
export const initialMilestones: StaticMilestone[] = [
  {
    catId: 'momo',
    date: '2024-02-04',
    title: '代码注入功能开发完成',
    icon: '💻'
  }
];
