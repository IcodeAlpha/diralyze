'use client';
import { useMemo } from 'react';
import { FirebaseProvider, type FirebaseProviderProps } from './provider';
import { initializeFirebase } from '.';

export const FirebaseClientProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const firebaseContext: FirebaseProviderProps = useMemo(() => {
    return initializeFirebase();
  }, []);
  return (
    <FirebaseProvider {...firebaseContext}>
      <>{children}</>
    </FirebaseProvider>
  );
};
