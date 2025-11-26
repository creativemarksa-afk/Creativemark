import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen flex items-center justify-center">
      <div className="text-center px-6 max-w-2xl mx-auto">
        <h1 className="text-8xl md:text-9xl font-bold text-[#ffd17a] mb-4">404</h1>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">Page Not Found</h2>
        <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
          Sorry, the page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform transform hover:scale-105 rounded-sm"
          >
            Go Home
          </Link>
          <Link
            href="/services"
            className="inline-block px-8 py-4 border border-[#ffd17a] text-[#ffd17a] font-semibold uppercase tracking-wider transition-transform transform hover:scale-105 hover:bg-[#ffd17a] hover:text-black rounded-sm"
          >
            Our Services
          </Link>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 border border-[#ffd17a] text-[#ffd17a] font-semibold uppercase tracking-wider transition-transform transform hover:scale-105 hover:bg-[#ffd17a] hover:text-black rounded-sm"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}