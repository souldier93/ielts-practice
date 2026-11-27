import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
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
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  InteractiveWidget: 'resizes-content',
} as Viewport;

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
      <body className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-100 selection:text-teal-950">
        {children}
      </body>
    </html>
  );
}
