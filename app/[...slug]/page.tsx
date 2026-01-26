import Link from 'next/link'

export default function UnderConstruction() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Under Construction
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          This page is currently being built. Check back soon!
        </p>
        <Link 
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  )
}
