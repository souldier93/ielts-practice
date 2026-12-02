import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { VocabClipperOverlay } from '@/components/vocab/VocabClipperOverlay';
import './globals.css';

const inter = Inter({
  variable: '--font-sans-vi',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono-code',
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'IELTS Practice — Luyện thi IELTS Academic 4 kỹ năng',
    template: '%s | IELTS Practice',
  },
  description:
    'Nền tảng luyện thi IELTS Academic toàn diện 4 kỹ năng Listening, Speaking, Reading và Writing, lưu tiến độ đồng bộ giữa điện thoại và máy tính.',
  applicationName: 'IELTS Practice',
  appleWebApp: {
    capable: true,
    title: 'IELTS Practice',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0f766e',
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-200/80 selection:text-slate-950">
        {children}
        <Suspense fallback={null}>
          <VocabClipperOverlay />
        </Suspense>
      </body>
    </html>
  );
}
