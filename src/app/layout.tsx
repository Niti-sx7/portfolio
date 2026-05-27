import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Professional Video Editor | Portfolio',
  description:
    'Freelance video editor specializing in short-form content, typography edits, and social media videos. High-quality editing with fast delivery.',
  keywords:
    'video editor, freelance, content creation, social media, shorts, reels, motion graphics',
  openGraph: {
    title: 'Professional Video Editor Portfolio',
    description: 'Elevate your content with premium video editing services',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
