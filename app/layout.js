import { GoogleTagManager } from '@next/third-parties/google';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Assistant from './components/assistant/assistant';
import Footer from './components/footer';
import Navbar from './components/navbar';
import './css/globals.scss';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Ayas Hussein | AI & Software Engineering Lead', template: '%s | Ayas Hussein' },
  description:
    'Portfolio of Ayas Hussein: AI agents, MCP integrations, RAG and full-stack platforms. Ask the built-in AI assistant or connect your own agent over MCP.',
  openGraph: { title: 'Ayas Hussein | AI & Software Engineering Lead', type: 'website', url: siteUrl },
  alternates: { types: { 'text/plain': '/llms.txt' } },
};

export const viewport = { themeColor: '#070914' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans">
        <div className="bg-scene" aria-hidden />
        <ToastContainer theme="dark" />
        <Navbar />
        <main className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pt-24">{children}</main>
        <Footer />
        <Assistant />
        {process.env.NEXT_PUBLIC_GTM && <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />}
      </body>
    </html>
  );
}
