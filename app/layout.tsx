import './globals.css';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import { AuthProvider } from '@/lib/auth-context';
import { Toaster } from '@/components/ui/sonner';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Marhaba Marriage Organization | Find Your Perfect Life Partner',
  description: 'Premium Pakistani & South Asian matrimonial services. Find your perfect life partner with Marhaba Marriage Organization.',
  keywords: 'matrimonial, marriage, Pakistani, South Asian, rishta, shadi, life partner',
  openGraph: {
    title: 'Marhaba Marriage Organization | Find Your Perfect Life Partner',
    description: 'Premium Pakistani & South Asian matrimonial services',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
          <Toaster position="bottom-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
