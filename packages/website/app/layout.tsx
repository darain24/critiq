import type { Metadata } from 'next';
import { Roboto, Roboto_Mono } from 'next/font/google';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto-mono',
});

export const metadata: Metadata = {
  title: 'Critiq — AI Code Review',
  description:
    'Catch bugs, security issues, and style problems before they ship. AI-powered code review using your own API keys — no subscriptions, no data sharing.',
  keywords: [
    'AI code review',
    'GitHub Action',
    'VS Code extension',
    'MCP',
    'Groq',
    'Gemini',
    'Cerebras',
  ],
  openGraph: {
    title: 'Critiq — AI Code Review',
    description:
      'Catch bugs before they ship. Free, open-source AI code review for VS Code, GitHub PRs, and MCP agents.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
