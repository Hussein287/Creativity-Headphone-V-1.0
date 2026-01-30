import Link from 'next/link';
import { FC } from 'react';

const Navbar: FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo*/}
        <Link href="/" className="text-2xl font-bold text-white tracking-tighter">
          Creativity<span className="text-primary">.</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-8">
          <Link href="#" className="text-gray-200 hover:text-primary transition-colors text-sm uppercase tracking-widest">Home</Link>
          <Link href="#" className="text-gray-200 hover:text-primary transition-colors text-sm uppercase tracking-widest">Features</Link>
          <Link href="#" className="text-gray-200 hover:text-primary transition-colors text-sm uppercase tracking-widest">Products</Link>
          <Link href="#" className="text-gray-200 hover:text-primary transition-colors text-sm uppercase tracking-widest">About</Link>
        </div>

        {/* Shop Now Button */}
        <button className="bg-primary text-black px-6 py-2 cursor-pointer rounded-full font-bold text-sm tracking-wide hover:bg-white hover:text-black transition-all ">
          SHOP NOW
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
