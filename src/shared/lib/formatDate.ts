export function formatDate(dateString: string): string {
  if (!dateString) return 'Дата неизвестна';
  const year = new Date(dateString).getFullYear();
  return isNaN(year) ? 'Дата неизвестна' : String(year);
}
