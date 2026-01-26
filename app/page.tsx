import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-8xl font-extrabold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
              Divine Haven
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6 font-light">
              A hub for our family
            </p>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12">
              If you&apos;d like to know more about our professional work and projects, 
              explore our individual portfolios below.
            </p>
          </div>
        </div>
      </section>

      {/* Family Members Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-200">
              Our Family
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Derrick */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  <h3 className="text-2xl font-bold mb-3 text-white">Derrick</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Software engineer passionate about system architecture and innovative solutions.
                  </p>
                  <Link 
                    href="https://derrickgm.com" 
                    target="_blank"
                    className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors group/link"
                  >
                    View Portfolio
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Elfrick */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  <h3 className="text-2xl font-bold mb-3 text-white">Elfrick</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Software & Robotics Engineer. FTC World Top-50, open-source innovator, 
                    and mentor building the next generation of technical leaders.
                  </p>
                  <Link 
                    href="https://elfrick.xyz" 
                    target="_blank"
                    className="inline-flex items-center text-purple-400 hover:text-purple-300 font-medium transition-colors group/link"
                  >
                    View Portfolio
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Angeline */}
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
                <div className="relative bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  <h3 className="text-2xl font-bold mb-3 text-white">Angeline</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Full-stack developer and designer passionate about creating impactful 
                    user experiences and innovative web solutions.
                  </p>
                  <Link 
                    href="https://angelinegm.netlify.app" 
                    target="_blank"
                    className="inline-flex items-center text-pink-400 hover:text-pink-300 font-medium transition-colors group/link"
                  >
                    View Portfolio
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-gray-800/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Divine Haven
          </p>
        </div>
      </footer>
    </main>
  )
}
