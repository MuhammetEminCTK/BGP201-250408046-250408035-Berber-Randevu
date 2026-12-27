import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useAuth } from './AuthContext';
import { db } from '../services/firebase';
import { Appointment, NewAppointment } from '../types';

interface AppointmentsContextValue {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  addAppointment: (data: NewAppointment) => Promise<void>;
  cancelAppointment: (id: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  reloadAppointments: () => void;
}

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(undefined);

function parseAppointment(id: string, data: Record<string, unknown>): Appointment {
  const status = data.status;
  if (
    typeof data.serviceId !== 'string' ||
    typeof data.serviceName !== 'string' ||
    typeof data.date !== 'string' ||
    typeof data.time !== 'string' ||
    typeof data.price !== 'number' ||
    typeof data.customerName !== 'string' ||
    typeof data.phone !== 'string' ||
    typeof data.note !== 'string' ||
    (status !== 'Aktif' && status !== 'İptal') ||
    typeof data.createdAt !== 'number'
  ) {
    throw new Error('Randevu verisi beklenen biçimde değil.');
  }

  return {
    id,
    serviceId: data.serviceId,
    serviceName: data.serviceName,
    date: data.date,
    time: data.time,
    price: data.price,
    customerName: data.customerName,
    phone: data.phone,
    note: data.note,
    status,
    createdAt: data.createdAt,
  };
}

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.uid;
  const [snapshotState, setSnapshotState] = useState<{
    userId: string | null;
    appointments: Appointment[];
    loading: boolean;
    error: string | null;
  }>({ userId: null, appointments: [], loading: true, error: null });
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!db || !userId) return;

    const appointmentsQuery = query(
      collection(db, 'appointments'),
      where('userId', '==', userId),
    );

    return onSnapshot(
      appointmentsQuery,
      (snapshot) => {
        try {
          const appointments = snapshot.docs
            .map((item) => parseAppointment(item.id, item.data()))
            .sort((first, second) => second.createdAt - first.createdAt);
          setSnapshotState({ userId, appointments, loading: false, error: null });
        } catch (error) {
          setSnapshotState({
            userId,
            appointments: [],
            loading: false,
            error: error instanceof Error ? error.message : 'Randevu verileri okunamadı.',
          });
        }
      },
      (error) => {
        setSnapshotState({
          userId,
          appointments: [],
          loading: false,
          error: `Randevular yüklenemedi: ${error.message}`,
        });
      },
    );
  }, [userId, refreshKey]);

  const hasCurrentSnapshot = snapshotState.userId === userId;
  const appointments = hasCurrentSnapshot ? snapshotState.appointments : [];
  const loading = Boolean(userId && (!hasCurrentSnapshot || snapshotState.loading));
  const error = hasCurrentSnapshot ? snapshotState.error : null;

  const requireFirestore = () => {
    if (!db || !userId) {
      throw new Error('Randevu kaydetmek için giriş yapmanız gerekir.');
    }
    return { firestore: db, currentUserId: userId };
  };

  const addAppointment = async (data: NewAppointment) => {
    const { firestore, currentUserId } = requireFirestore();
    await addDoc(collection(firestore, 'appointments'), {
      ...data,
      userId: currentUserId,
      status: 'Aktif',
      createdAt: Date.now(),
    });
  };

  const cancelAppointment = async (id: string) => {
    const { firestore } = requireFirestore();
    await updateDoc(doc(firestore, 'appointments', id), { status: 'İptal' });
  };

  const deleteAppointment = async (id: string) => {
    const { firestore } = requireFirestore();
    await deleteDoc(doc(firestore, 'appointments', id));
  };

  const reloadAppointments = () => {
    setRefreshKey((current) => current + 1);
  };

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        loading,
        error,
        addAppointment,
        cancelAppointment,
        deleteAppointment,
        reloadAppointments,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments(): AppointmentsContextValue {
  const context = useContext(AppointmentsContext);
  if (!context) {
    throw new Error('useAppointments, AppointmentsProvider içinde kullanılmalı');
  }
  return context;
}
