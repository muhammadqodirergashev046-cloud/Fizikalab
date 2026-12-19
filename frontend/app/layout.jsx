import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const body = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-body' });
const head = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-head' });

export const metadata = {
  title: 'FizikaLab — Interaktiv Virtual Fizika Laboratoriyasi',
  description:
    "7–9-sinf o'quvchilari uchun maktab fizikasi: 3D/2D simulyatsiyalar, jonli grafiklar, KaTeX formulalar va mini-testlar.",
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="uz" suppressHydrationWarning className={`${body.variable} ${head.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-12 sm:px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
