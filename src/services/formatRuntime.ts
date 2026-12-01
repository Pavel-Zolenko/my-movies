export const formatRuntime = (minutes?: number) => {
  if (!minutes) return '—';
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours ? `${hours}г ${remainder}хв` : `${remainder}хв`;
};

export const getYear = (date?: string) => date?.slice(0, 4) ?? '—';
