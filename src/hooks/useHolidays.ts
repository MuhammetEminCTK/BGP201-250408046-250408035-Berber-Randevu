import { useCallback, useEffect, useState } from 'react';
import { fetchHolidays } from '../services/holidayApi';
import { apiDateToDisplay } from '../utils/dateUtils';

// 'GG.AA.YYYY' -> tatil adı
export type HolidayMap = Record<string, string>;

interface UseHolidaysResult {
  holidays: HolidayMap;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

// Bu yıl ve gelecek yılın resmi tatillerini getirir (yıl sonunda randevu alınabilsin diye).
export function useHolidays(): UseHolidaysResult {
  const [holidays, setHolidays] = useState<HolidayMap>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<{ holidays: HolidayMap; error: string | null }> => {
    try {
      const year = new Date().getFullYear();
      const [thisYear, nextYear] = await Promise.all([
        fetchHolidays(year),
        fetchHolidays(year + 1),
      ]);
      const map: HolidayMap = {};
      [...thisYear, ...nextYear].forEach((h) => {
        map[apiDateToDisplay(h.date)] = h.localName;
      });
      return { holidays: map, error: null };
    } catch {
      return {
        holidays: {},
        error: 'Resmi tatil günleri alınamadı. Tüm günler açık gösteriliyor.',
      };
    }
  }, []);

  useEffect(() => {
    let active = true;

    void load().then((result) => {
      if (!active) return;
      setHolidays(result.holidays);
      setError(result.error);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [load]);

  const refresh = useCallback(() => {
    setLoading(true);
    setError(null);
    void load().then((result) => {
      setHolidays(result.holidays);
      setError(result.error);
      setLoading(false);
    });
  }, [load]);

  return { holidays, loading, error, refresh };
}
