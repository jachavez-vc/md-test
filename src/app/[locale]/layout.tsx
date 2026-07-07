import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Montserrat } from 'next/font/google';
import { routing } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import { CookieConsentBanner } from '@/components/consent/CookieConsentBanner';
import '../globals.css';
import Footer from '@/components/Footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'es' | 'en')) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={montserrat.variable}>
      <body className="font-sans bg-white">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="w-full mt-20">{children}</main>
          <Footer />
          <CookieConsentBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}