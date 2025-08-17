import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Interactive Quiz App',
  description: 'Test your knowledge with this interactive quiz application',
  keywords: ['quiz', 'education', 'learning', 'interactive'],
  authors: [{ name: 'Quiz App' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0066cc" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <div id="root">
          {children}
        </div>
      </body>
    </html>
  );
}
