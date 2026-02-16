import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI PM Portfolio',
  description: 'I Design AI-Native Product Systems',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
