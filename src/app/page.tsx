
'use client';

import { useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { users as initialUsers } from '@/lib/data';
import { redirect } from 'next/navigation';

export default function Home() {
  
  useEffect(() => {
    const seedDatabase = async () => {
      const usersCollectionRef = collection(db, 'users');
      const snapshot = await getDocs(usersCollectionRef);
      if (snapshot.empty) {
        console.log('No users found in Firestore, seeding initial data...');
        const batch = writeBatch(db);
        initialUsers.forEach((user) => {
          // Aseguramos que el doc ref se cree correctamente con el id del usuario
          const docRef = doc(usersCollectionRef, user.id);
          batch.set(docRef, user);
        });
        await batch.commit();
        console.log('Initial user data seeded to Firestore.');
      } else {
        console.log('Users already exist in Firestore, skipping seed.');
      }
      redirect('/dashboard');
    };

    seedDatabase().catch(console.error);
  }, []);


  return (
    <div className="flex h-screen items-center justify-center">
      <p>Cargando y configurando la aplicación...</p>
    </div>
  );
}
