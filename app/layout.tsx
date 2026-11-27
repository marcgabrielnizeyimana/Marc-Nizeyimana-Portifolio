import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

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
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#ECF0F3] text-[#3C3E41] antialiased selection:bg-[#FF014F]/15 selection:text-[#1E2125]"
      >
        {children}
      </body>
    </html>
  );
}
