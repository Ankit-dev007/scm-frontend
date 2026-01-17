import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Shree Collection Maheshna',
  description: 'Exquisite Jewellery Collection',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans min-h-screen bg-[#F7F5F2] flex justify-center`}
      >
        {/* Mobile App Container */}
        <div className="w-full max-w-[480px] min-h-screen bg-white flex flex-col relative shadow-lg overflow-hidden">

          {/* Announcement Bar */}
          <div className="bg-[#F2C6B3] text-[#3A2E2A] text-[11px] font-semibold text-center py-2 uppercase tracking-widest">
            Minimum Order Value ₹200/- Only
          </div>

          <Navbar />

          <main className="flex-grow bg-white">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
