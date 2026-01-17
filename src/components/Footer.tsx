import Link from 'next/link';

const Footer = () => {
    return (
      <footer className="bg-black text-white pt-12 pb-8">
        <div className="px-6">
          <div className="flex flex-col items-center text-center">
            <h3 className="text-2xl font-serif font-bold text-white tracking-widest uppercase mb-4">
              Shree<span className="text-gold">.</span>
            </h3>
            <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
              Timeless elegance, handcrafted for you. Exquisite jewellery for every occasion.
            </p>
            
            {/* Minimal Links */}
            <div className="flex space-x-8 mb-8 text-sm tracking-wider uppercase text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/category/all" className="hover:text-white transition-colors">Collection</Link>
            </div>

            <div className="w-12 h-px bg-gray-800 mb-8"></div>

            <p className="text-xs text-gray-600">
              &copy; {new Date().getFullYear()} Shree Collection. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
