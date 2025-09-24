'use client';
import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

// export const metadata: Metadata = {
//   title: 'Khel Pathshala',
//   description: 'Nurturing talent, promoting fitness.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const showFooterOnPages = ['/', '/about', '/features', '/contact', '/privacy-policy'];
  const shouldShowFooter = showFooterOnPages.includes(pathname);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Khel Pathshala</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen flex flex-col')}>
        <Header />
        <main className="flex-grow">{children}</main>
        {shouldShowFooter && <Footer />}
      </body>
    </html>
  );
}
