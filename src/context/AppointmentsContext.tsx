import React, { createContext, ReactNode, useContext, useState } from 'react';
import { Appointment, NewAppointment } from '../types';

// Ekranlar arasında paylaşılan randevu verisi (6. hafta: useState + useContext).
// Veriler şimdilik bellekte tutulur, uygulama kapanınca silinir. 12. haftada Firestore'a taşınacak.

interface AppointmentsContextValue {
  appointments: Appointment[];
  addAppointment: (data: NewAppointment) => void;
  cancelAppointment: (id: string) => void;
  deleteAppointment: (id: string) => void;
}

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(undefined);

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const addAppointment = (data: NewAppointment) => {
    const now = Date.now();
    const item: Appointment = { ...data, id: `${now}`, status: 'Aktif', createdAt: now };
    setAppointments((prev) => [item, ...prev]);
  };

  const cancelAppointment = (id: string) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'İptal' } : a)));
  };

  const deleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <AppointmentsContext.Provider
      value={{ appointments, addAppointment, cancelAppointment, deleteAppointment }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments(): AppointmentsContextValue {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) {
    throw new Error('useAppointments, AppointmentsProvider içinde kullanılmalı');
  }
  return ctx;
}
