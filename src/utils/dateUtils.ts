// Tarih yardımcı fonksiyonları

const DAY_NAMES: string[] = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

const MONTH_NAMES: string[] = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

export interface DayOption {
  label: string; // 'Pzt'
  dayNumber: string; // '24'
  month: string; // 'Kas'
  date: string; // '24.11.2026'
}

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatDate(d: Date): string {
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function parseDisplayDate(value: string): Date | null {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function isBeforeToday(value: string, today = new Date()): boolean {
  const date = parseDisplayDate(value);
  if (!date) return false;

  date.setHours(0, 0, 0, 0);
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return date < startOfToday;
}

// API'den gelen '2026-01-01' biçimini '01.01.2026' biçimine çevirir.
export function apiDateToDisplay(apiDate: string): string {
  const [year, month, day] = apiDate.split('-');
  return `${day}.${month}.${year}`;
}

// Bugünden başlayarak ileriye doğru günleri üretir (Pazar kapalı sayılır).
export function getNextDays(count: number): DayOption[] {
  const result: DayOption[] = [];
  const current = new Date();
  while (result.length < count) {
    current.setDate(current.getDate() + 1);
    if (current.getDay() !== 0) {
      result.push({
        label: DAY_NAMES[current.getDay()],
        dayNumber: pad(current.getDate()),
        month: MONTH_NAMES[current.getMonth()],
        date: formatDate(current),
      });
    }
  }
  return result;
}
