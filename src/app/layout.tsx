import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthModal from '@/components/auth/AuthModal';
import CompareDrawer from '@/components/common/CompareDrawer';
import ToastNotification from '@/components/common/ToastNotification';

export const metadata: Metadata = {
  title: 'ApexEstate | Luxury Real Estate & Living',
  description: 'Inspired by Airbnb, Zillow, and MagicBricks. Discover luxury apartments, villas, penthouses, and commercial spaces across top cities.',
  keywords: ['real estate', 'property', 'luxury apartments', 'villa', 'penthouse', 'rent', 'buy property', 'mortgage calculator'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <AppProvider>
            <Navbar />
            <ToastNotification />
            <main className="flex-1">
              {children}
            </main>
            <CompareDrawer />
            <Footer />
            <AuthModal />
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
