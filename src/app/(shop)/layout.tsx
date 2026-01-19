import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Shree Collection Maheshna',
  description: 'Exquisite Jewellery Collection',
};

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-center min-h-screen bg-[#F7F5F2] font-sans">
        {/* Mobile App Container */}
        <div className="w-full max-w-[480px] min-h-screen bg-white flex flex-col relative shadow-lg overflow-hidden">
          
          <Navbar />

          <main className="flex-grow bg-white">
            {children}
          </main>

          <Footer />
        </div>
    </div>
  );
}
