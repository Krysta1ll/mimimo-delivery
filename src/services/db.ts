import Dexie, { type Table } from 'dexie';

export type CatId = 'mimimo' | 'momo';

export interface Diary {
  id?: number;
  catId: CatId;
  image: string; // Base64 string
  description: string;
  mood: string; // Emoji
  date: Date;
}

export interface Milestone {
  id?: number;
  catId: CatId;
  title: string;
  date: Date;
  icon: string; // Emoji or icon name
}

export class MimimoDatabase extends Dexie {
  diaries!: Table<Diary>;
  milestones!: Table<Milestone>;

  constructor() {
    super('MimimoDatabase');
    // Version 3: Add milestones
    this.version(3).stores({
      diaries: '++id, catId, date, mood',
      milestones: '++id, catId, date'
    });

    // Version 2: Add catId
    this.version(2).stores({
      diaries: '++id, catId, date, mood'
    }).upgrade(tx => {
      // Migrate existing data to have default catId 'mimimo'
      return tx.table('diaries').toCollection().modify(diary => {
        diary.catId = 'mimimo';
      });
    });
    
    this.version(1).stores({
      diaries: '++id, date, mood'
    });
  }
}

export const db = new MimimoDatabase();
