import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>✝️</span> Faithful Media
            </h3>
            <p className="text-stone-300 text-sm">
              Spreading God's word through powerful visual storytelling and teaching.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/videos" className="hover:text-white">Videos</Link></li>
              <li><Link href="/testimonials" className="hover:text-white">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <p className="text-stone-300 text-sm">
              Follow us across platforms for daily encouragement and teaching.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-6 text-center text-sm text-stone-400">
          <p>&copy; {new Date().getFullYear()} Faithful Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}