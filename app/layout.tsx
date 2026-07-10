import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '@/lib/auth-context';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'Marhaba Marriage Organization | Find Your Perfect Life Partner',
  description:
    'Premium Pakistani & South Asian matrimonial services. Find your perfect life partner with Marhaba Marriage Organization.',
  keywords:
    'matrimonial, marriage, Pakistani, South Asian, rishta, shadi, life partner',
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
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
          <Toaster position="bottom-right" />
        </AuthProvider>
      </body>
    </html>
  );
}