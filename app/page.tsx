import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-indigo-700 dark:text-indigo-400">
            Mahalakshmi G
          </h1>
          <nav className="hidden md:flex gap-8 font-medium text-gray-700 dark:text-gray-300">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white">
            Hi, I’m <span className="text-indigo-600">Maha</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            Full Stack Developer
          </p>
          <p className="mt-6 text-gray-500 dark:text-gray-400 max-w-lg">
            I design and build modern, scalable web applications using
            React, Next.js, Node.js and databases.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#contact"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg shadow-md"
            >
              Contact Me
            </a>
             <a
              href="/maha.pdf"
             
              className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-8 py-3 rounded-lg transition"
            >
              View Resume
            </a>

           
          </div>
        </div>

        <div className="flex justify-center">
          <Image
            src="/profile.jpg"
            alt="Profile"
            width={220}
            height={220}
            className="rounded-full object-cover w-56 h-56 shadow-xl border-4 border-indigo-200"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
            About Me
          </h3>

          <p className="mt-6 text-gray-600 dark:text-gray-400">
            Passionate developer who enjoys solving problems and building
            user-friendly digital products.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-indigo-50 dark:bg-gray-700">
              <h4 className="font-semibold text-indigo-700 dark:text-indigo-400">
                Frontend
              </h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                React, Next.js, Tailwind
              </p>
            </div>

            <div className="p-6 rounded-xl bg-purple-50 dark:bg-gray-700">
              <h4 className="font-semibold text-purple-700 dark:text-purple-400">
                Backend
              </h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Node.js, Express
              </p>
            </div>

            <div className="p-6 rounded-xl bg-pink-50 dark:bg-gray-700">
              <h4 className="font-semibold text-pink-700 dark:text-pink-400">
                Database
              </h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                MySQL, MongoDB
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <h4 className="font-semibold text-lg">Online Quiz Application</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                HTML, CSS, PHP & MySQL based quiz system.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <h4 className="font-semibold text-lg">Computer Center Portal</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Node.js & Express based management system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-md mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Get In Touch
          </h3>
{/* Social Links */}
         <form
  action="https://formspree.io/f/xaqwryaq"
  method="POST"
  className="space-y-4"
>
  <input
    type="text"
    name="name"
    placeholder="Name"
    required
    className="w-full p-3 rounded-lg border dark:bg-gray-700"
  />

  <input
    type="email"
    name="email"
    placeholder="Email"
    required
    className="w-full p-3 rounded-lg border dark:bg-gray-700"
  />

  <textarea
    name="message"
    placeholder="Message"
    rows={4}
    required
    className="w-full p-3 rounded-lg border dark:bg-gray-700"
  />

  <button
    type="submit"
    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg"
  >
    Send Message
  </button>
</form>


          
        </div>
        <div className="mt-8 flex justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/mahalakshmi-g-526126281"
              target="_blank"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/mahag0125-afk"
              target="_blank"
              className="px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-lg"
            >
              GitHub
            </a>
          </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 dark:text-gray-400">
        © 2025 Mahalakshmi G. All rights reserved.
      </footer>

    </div>
  );
}
