// Ścieżki zawsze przez ten helper – strona działa pod podkatalogiem GitHub Pages i pod własną domeną.
const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : import.meta.env.BASE_URL + '/';

export function url(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return base + path.replace(/^\//, '');
}

export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  return 'tel:' + (digits.startsWith('+') ? digits : '+48' + digits);
}
