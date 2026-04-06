import './globals.css';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { DashboardProvider } from '@/lib/dashboard-context';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'InnovWave - AI-Powered Working Capital Dashboard',
  description: 'AI-powered financial insights for SMEs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <DashboardProvider>
          {children}
          <Toaster richColors />
        </DashboardProvider>
      </body>
    </html>
  );
}
