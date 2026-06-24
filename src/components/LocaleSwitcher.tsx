'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    // Cambia el locale en la URL actual
    const segments = pathname.split('/').filter(Boolean);
    
    if (segments.length > 0) {
      // Reemplaza el primer segmento (locale) con el nuevo
      segments[0] = newLocale;
      router.push('/' + segments.join('/'));
    } else {
      router.push(`/${newLocale}`);
    }
  };

  return (
    <div style={{ padding: '0.5rem 1rem' }}>
      <select
        value={locale}
        onChange={(e) => switchLocale(e.target.value)}
        style={{ padding: '4px 8px', borderRadius: '4px' }}
      >
        <option value="es">ES</option>
        <option value="en">EN</option>
      </select>
    </div>
  );
}