import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pixel-bg">
      {/* Hero Section with 8-bit Cat Art */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
        {/* Decorative 8-bit pixel elements */}
        <div className="absolute top-20 left-10 opacity-30 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="text-6xl" style={{ imageRendering: 'pixelated' }}>🐱</div>
        </div>
        <div className="absolute bottom-20 right-10 opacity-30 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <div className="text-5xl" style={{ imageRendering: 'pixelated' }}>😸</div>
        </div>
        <div className="absolute top-40 right-20 opacity-20 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
          <div className="text-4xl" style={{ imageRendering: 'pixelated' }}>🐾</div>
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* 8-bit Cat Illustration */}
            <div className="mb-8 flex justify-center">
              <div className="relative pixel-border-purple p-4 bg-white/90 rounded-lg">
                <Image
                  src="/cats-pixel-art.png"
                  alt="Three 8-bit pixel art cats"
                  width={240}
                  height={80}
                  className="drop-shadow-lg"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent leading-tight" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
              Divine Haven
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-light">
              A hub for our family
            </p>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              If you&apos;d like to know more about our professional work and projects, 
              explore our individual portfolios below.
            </p>
          </div>
        </div>
      </section>

      {/* Family Members Section with 8-bit styling */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-700" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
              Our Family
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Derrick */}
              <div className="group relative">
                <div className="relative bg-white/90 backdrop-blur-sm rounded-lg p-8 pixel-border border-pink-400 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="mb-4 text-5xl" style={{ imageRendering: 'pixelated' }}>🐈‍⬛</div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>Derrick</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Software engineer passionate about system architecture and innovative solutions.
                  </p>
                  <Link 
                    href="https://derrickgm.com" 
                    target="_blank"
                    className="inline-flex items-center pixel-button bg-pink-200 hover:bg-pink-300 text-gray-800 px-4 py-2 rounded font-semibold transition-colors group/link"
                  >
                    View Portfolio
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Elfrick */}
              <div className="group relative">
                <div className="relative bg-white/90 backdrop-blur-sm rounded-lg p-8 pixel-border-purple border-purple-400 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="mb-4 text-5xl" style={{ imageRendering: 'pixelated' }}>🐈</div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>Elfrick</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Software & Robotics Engineer. FTC World Top-50, open-source innovator, 
                    and mentor building the next generation of technical leaders.
                  </p>
                  <Link 
                    href="https://elfrick.xyz" 
                    target="_blank"
                    className="inline-flex items-center pixel-button bg-purple-200 hover:bg-purple-300 text-gray-800 px-4 py-2 rounded font-semibold transition-colors group/link"
                  >
                    View Portfolio
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>

              {/* Angeline */}
              <div className="group relative">
                <div className="relative bg-white/90 backdrop-blur-sm rounded-lg p-8 pixel-border-blue border-blue-400 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="mb-4 text-5xl" style={{ imageRendering: 'pixelated' }}>🐱</div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>Angeline</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Full-stack developer and designer passionate about creating impactful 
                    user experiences and innovative web solutions.
                  </p>
                  <Link 
                    href="https://angelinegm.netlify.app" 
                    target="_blank"
                    className="inline-flex items-center pixel-button bg-blue-200 hover:bg-blue-300 text-gray-800 px-4 py-2 rounded font-semibold transition-colors group/link"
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

      {/* Decorative 8-bit cat section */}
      <section className="py-16 flex justify-center items-center gap-8 flex-wrap opacity-40">
        <div className="text-6xl animate-bounce" style={{ imageRendering: 'pixelated', animationDuration: '2s' }}>🐱</div>
        <div className="text-5xl animate-bounce" style={{ imageRendering: 'pixelated', animationDuration: '2.5s', animationDelay: '0.5s' }}>😸</div>
        <div className="text-6xl animate-bounce" style={{ imageRendering: 'pixelated', animationDuration: '3s', animationDelay: '1s' }}>🐾</div>
        <div className="text-5xl animate-bounce" style={{ imageRendering: 'pixelated', animationDuration: '2.2s', animationDelay: '1.5s' }}>😺</div>
        <div className="text-4xl animate-bounce" style={{ imageRendering: 'pixelated', animationDuration: '2.8s', animationDelay: '0.3s' }}>🐈</div>
      </section>

      {/* Footer with 8-bit style */}
      <footer className="py-12 border-t-4 border-pink-300 bg-white/60 pixel-bg">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4 flex justify-center gap-4">
            <span className="text-3xl" style={{ imageRendering: 'pixelated' }}>🐱</span>
            <span className="text-2xl" style={{ imageRendering: 'pixelated' }}>😸</span>
            <span className="text-3xl" style={{ imageRendering: 'pixelated' }}>🐾</span>
          </div>
          <p className="text-gray-600 text-sm" style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>
            © {new Date().getFullYear()} Divine Haven
          </p>
        </div>
      </footer>
    </main>
  )
}
