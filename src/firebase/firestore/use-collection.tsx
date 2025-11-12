'use client';
import { useReducer, useEffect, useMemo } from 'react';
import {
  onSnapshot,
  query,
  collection,
  where,
  orderBy,
  limit,
  startAt,
  startAfter,
  endAt,
  endBefore,
  doc,
  getDoc,
  getDocs,
  Query,
  DocumentData,
  FirestoreError,
  QuerySnapshot,
  CollectionReference,
  DocumentReference,
} from 'firebase/firestore';

export const useMemoFirebase = (factory: () => any, deps: any[]) => {
  return useMemo(factory, deps);
};

export interface UseCollectionOptions {
  sort?: {
    by: string;
    order?: 'asc' | 'desc';
  };
  limit?: number;
  startAt?: any;
  startAfter?: any;
  endAt?: any;
  endBefore?: any;
}

export type UseCollectionResult<T> = {
  data: T[] | null;
  loading: boolean;
  error: FirestoreError | null;
};

function collectionReducer<T>(
  state: UseCollectionResult<T>,
  action:
    | { type: 'loading' }
    | { type: 'success'; payload: T[] }
    | { type: 'error'; payload: FirestoreError }
): UseCollectionResult<T> {
  switch (action.type) {
    case 'loading':
      return { data: null, loading: true, error: null };
    case 'success':
      return { data: action.payload, loading: false, error: null };
    case 'error':
      return { data: null, loading: false, error: action.payload };
    default:
      throw new Error('Invalid action');
  }
}

function useCollection<T>(
  ref: CollectionReference<T> | Query<T> | null,
  options?: UseCollectionOptions
): UseCollectionResult<T> {
  const [state, dispatch] = useReducer(collectionReducer<T>, {
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!ref) {
      dispatch({ type: 'success', payload: [] });
      return;
    }

    const unsubscribe = onSnapshot(
      ref,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const data: T[] = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as unknown as T)
        );
        dispatch({ type: 'success', payload: data });
      },
      (error: FirestoreError) => {
        dispatch({ type: 'error', payload: error });
      }
    );

    return () => unsubscribe();
  }, [ref]);

  return state;
}

export { useCollection };
