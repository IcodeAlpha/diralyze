'use client';
import { useReducer, useEffect } from 'react';
import { onSnapshot, doc, getDoc, DocumentReference, DocumentData, FirestoreError, DocumentSnapshot } from 'firebase/firestore';

export type UseDocumentResult<T> = {
  data: T | null;
  loading: boolean;
  error: FirestoreError | null;
};

function documentReducer<T>(
  state: UseDocumentResult<T>,
  action:
    | { type: 'loading' }
    | { type: 'success'; payload: T | null }
    | { type: 'error'; payload: FirestoreError }
): UseDocumentResult<T> {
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

function useDoc<T>(ref: DocumentReference<T> | null): UseDocumentResult<T> {
  const [state, dispatch] = useReducer(documentReducer<T>, {
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!ref) {
      dispatch({ type: 'success', payload: null });
      return;
    }

    const unsubscribe = onSnapshot(
      ref,
      (snapshot: DocumentSnapshot<DocumentData>) => {
        if (snapshot.exists()) {
          const data = { id: snapshot.id, ...snapshot.data() } as unknown as T;
          dispatch({ type: 'success', payload: data });
        } else {
          dispatch({ type: 'success', payload: null });
        }
      },
      (error: FirestoreError) => {
        dispatch({ type: 'error', payload: error });
      }
    );

    return () => unsubscribe();
  }, [ref]);

  return state;
}

export { useDoc };
