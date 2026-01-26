import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Divine Haven
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              A collective of engineers, developers, and innovators building the future
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We create solutions that matter—from robotics and software engineering 
              to full-stack development and open-source innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Derrick */}
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-bold mb-4">Derrick</h3>
              <p className="text-gray-300 mb-6">
                Software engineer with a passion for system architecture and innovative solutions.
              </p>
              <Link 
                href="https://derrickgm.com" 
                target="_blank"
                className="inline-block text-blue-400 hover:text-blue-300 font-semibold"
              >
                View Portfolio →
              </Link>
            </div>

            {/* Elfrick */}
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-bold mb-4">Elfrick</h3>
              <p className="text-gray-300 mb-6">
                Software & Robotics Engineer. FTC World Top-50, open-source innovator, 
                and mentor building the next generation of technical leaders.
              </p>
              <Link 
                href="https://elfrick.xyz" 
                target="_blank"
                className="inline-block text-blue-400 hover:text-blue-300 font-semibold"
              >
                View Portfolio →
              </Link>
            </div>

            {/* Angeline */}
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-colors">
              <h3 className="text-2xl font-bold mb-4">Angeline</h3>
              <p className="text-gray-300 mb-6">
                Full-stack developer and designer passionate about creating impactful 
                user experiences and innovative web solutions.
              </p>
              <Link 
                href="https://angelinegm.netlify.app" 
                target="_blank"
                className="inline-block text-blue-400 hover:text-blue-300 font-semibold"
              >
                View Portfolio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">What We Do</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="p-6 bg-gray-900 rounded-lg border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-400">Engineering Excellence</h3>
                <p className="text-gray-300">
                  From robotics systems to scalable web applications, we build 
                  solutions that solve real-world problems.
                </p>
              </div>
              <div className="p-6 bg-gray-900 rounded-lg border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-purple-400">Open Source</h3>
                <p className="text-gray-300">
                  Contributing to and creating open-source projects that benefit 
                  the global developer and engineering community.
                </p>
              </div>
              <div className="p-6 bg-gray-900 rounded-lg border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-pink-400">Innovation</h3>
                <p className="text-gray-300">
                  Pushing boundaries in software development, robotics, and 
                  full-stack engineering with cutting-edge technologies.
                </p>
              </div>
              <div className="p-6 bg-gray-900 rounded-lg border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 text-blue-400">Mentorship</h3>
                <p className="text-gray-300">
                  Empowering the next generation through education, outreach, 
                  and collaborative learning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800 bg-gray-900">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Divine Haven. Building the future, one project at a time.</p>
        </div>
      </footer>
    </main>
  )
}
