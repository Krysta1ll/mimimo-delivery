import { db } from './db';
import { initialDiaries, initialMilestones } from './initialData';

export async function syncInitialData() {
  console.log('Starting data sync...');
  
  // Sync Diaries
  for (const diary of initialDiaries) {
    const diaryDate = new Date(diary.date);
    // Try to find a duplicate
    // We consider it a duplicate if catId, date (day), and description match
    const exists = await db.diaries
      .where('catId')
      .equals(diary.catId)
      .filter(d => {
        const dDate = new Date(d.date);
        return dDate.toDateString() === diaryDate.toDateString() && 
               d.description === diary.description;
      })
      .first();

    if (!exists) {
      console.log('Adding new static diary:', diary.description);
      await db.diaries.add({
        catId: diary.catId,
        date: diaryDate,
        mood: diary.mood,
        description: diary.description,
        image: diary.image
      });
    }
  }

  // Sync Milestones
  for (const milestone of initialMilestones) {
    const milestoneDate = new Date(milestone.date);
    
    const exists = await db.milestones
      .where('catId')
      .equals(milestone.catId)
      .filter(m => {
        const mDate = new Date(m.date);
        return mDate.toDateString() === milestoneDate.toDateString() && 
               m.title === milestone.title;
      })
      .first();

    if (!exists) {
      console.log('Adding new static milestone:', milestone.title);
      await db.milestones.add({
        catId: milestone.catId,
        date: milestoneDate,
        title: milestone.title,
        icon: milestone.icon
      });
    }
  }
  
  console.log('Data sync complete.');
}
