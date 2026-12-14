import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Marc Gabriel Nizeyimana — Web Developer & Data Analyst',
  description:
    'Interactive portfolio of Marc Gabriel Nizeyimana showcasing Web Development and Data Analytics projects, technical skills, and project management.',
  openGraph: {
    title: 'Marc Gabriel Nizeyimana — Web Developer & Data Analyst',
    description:
      'Explore Web Development and Data Analytics divisions, interactive 3D visuals, and structured technical projects by Marc Gabriel Nizeyimana.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marc Gabriel Nizeyimana — Web Developer & Data Analyst',
    description:
      'Web Development & Data Analytics portfolio for international recruiters, employers, and clients.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#ECF0F3] text-[#3C3E41] antialiased selection:bg-[#FF014F]/15 selection:text-[#1E2125]"
      >
        {children}
      </body>
    </html>
  );
}
