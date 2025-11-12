import { collection, writeBatch, getDocs, getFirestore } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { tenders, entities } from './mock-data';

export async function seedDatabase() {
  const { firestore } = initializeFirebase();
  const batch = writeBatch(firestore);

  const tendersCollection = collection(firestore, 'tenders');
  const tendersSnapshot = await getDocs(tendersCollection);
  if (tendersSnapshot.empty) {
    console.log('Seeding tenders...');
    tenders.forEach((tender) => {
      const docRef = collection(firestore, 'tenders').doc(tender.id);
      batch.set(docRef, tender);
    });
  }

  const entitiesCollection = collection(firestore, 'entities');
  const entitiesSnapshot = await getDocs(entitiesCollection);
  if (entitiesSnapshot.empty) {
    console.log('Seeding entities...');
    entities.forEach((entity) => {
      const docRef = collection(firestore, 'entities').doc(entity.id);
      batch.set(docRef, entity);
    });
  }

  try {
    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// To run this script, you can expose it via a temporary API route
// or run it from a client component on a button click.
// For example, in a component:
// import { seedDatabase } from '@/lib/seed-db';
// <Button onClick={seedDatabase}>Seed Database</Button>
