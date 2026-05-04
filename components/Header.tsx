import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-900">
            <span className="text-2xl">✝️</span>
            <span>Faithful Media</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-stone-700 hover:text-primary-900 font-medium transition-colors">
              Home
            </Link>
            <Link href="/videos" className="text-stone-700 hover:text-primary-900 font-medium transition-colors">
              Videos
            </Link>
            <Link href="/testimonials" className="text-stone-700 hover:text-primary-900 font-medium transition-colors">
              Testimonials
            </Link>
            <Link href="/pages/about" className="text-stone-700 hover:text-primary-900 font-medium transition-colors">
              About
            </Link>
          </nav>

          <Link
            href="/videos"
            className="md:hidden px-4 py-2 bg-primary-900 text-white rounded-full text-sm font-medium"
          >
            Watch
          </Link>
        </div>
      </div>
    </header>
  );
}