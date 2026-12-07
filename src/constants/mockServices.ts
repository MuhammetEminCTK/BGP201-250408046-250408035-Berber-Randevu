import { Service } from '../types';

// Geçici (sahte) veri. 12. haftada Firestore'dan okunacak.
export const MOCK_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Saç Kesimi',
    category: 'Saç',
    durationMin: 40,
    price: 350,
    description: 'Makine veya makas ile klasik ve fade kesim. Yıkama dahildir.',
  },
  {
    id: 's2',
    name: 'Sakal Tıraşı',
    category: 'Sakal',
    durationMin: 20,
    price: 200,
    description: 'Sıcak havlu ve tıraş köpüğü ile ustura tıraşı.',
  },
  {
    id: 's3',
    name: 'Saç ve Sakal',
    category: 'Saç',
    durationMin: 60,
    price: 500,
    description: 'Saç kesimi ile sakal düzeltme birlikte yapılır.',
  },
  {
    id: 's4',
    name: 'Sakal Tasarımı',
    category: 'Sakal',
    durationMin: 30,
    price: 250,
    description: 'Sakal şekillendirme ve kenar düzeltme.',
  },
  {
    id: 's5',
    name: 'Saç Boyama',
    category: 'Saç',
    durationMin: 60,
    price: 700,
    description: 'Dip boya veya komple boya. Fiyat saç uzunluğuna göre değişebilir.',
  },
  {
    id: 's6',
    name: 'Cilt Temizliği',
    category: 'Bakım',
    durationMin: 45,
    price: 500,
    description: 'Derin temizleme, peeling ve nemlendirici maske.',
  },
  {
    id: 's7',
    name: 'Çocuk Saç Kesimi',
    category: 'Saç',
    durationMin: 30,
    price: 250,
    description: '12 yaş altı çocuklar için saç kesimi.',
  },
];

export const TIME_SLOTS: string[] = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:30',
  '14:30',
  '15:30',
  '16:30',
  '17:30',
  '18:30',
];
