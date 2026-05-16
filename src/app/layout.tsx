import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Salal Bacha - Professional Platform',
  description: 'Premium digital platform showcasing expertise and experience',
  keywords: ['professional', 'portfolio', 'experience', 'digital'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://salal-bacha.com',
    title: 'Salal Bacha - Professional Platform',
    description: 'Premium digital platform showcasing expertise and experience',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salal Bacha - Professional Platform',
    description: 'Premium digital platform showcasing expertise and experience',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-light-text">
        {children}
      </body>
    </html>
  );
}
