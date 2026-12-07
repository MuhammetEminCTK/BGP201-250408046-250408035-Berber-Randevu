import { PublicHoliday } from '../types';

// 10. hafta: harici REST API'den veri çekme (Nager.Date resmi tatil API'si)
const API_URL = 'https://date.nager.at/api/v3/PublicHolidays';
const COUNTRY_CODE = 'TR';

export async function fetchHolidays(year: number): Promise<PublicHoliday[]> {
  const response = await fetch(`${API_URL}/${year}/${COUNTRY_CODE}`);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  const data = (await response.json()) as PublicHoliday[];
  return data;
}
