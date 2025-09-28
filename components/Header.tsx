import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-lg border-b-4 border-gray-200">
      <div className="w-100 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center lg:justify-center sm:justify-start h-16">
            <Link href="/" className="text-2xl font-bold text-gray-900">
              Modern Walk
            </Link>
        </div>
      </div>
    </header>
  );
}
