export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to <span className="text-blue-600">Neuraval</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mb-6">
          Empowering businesses with modern Website Development and AI Automation solutions.
        </p>
        <a
          href="#contact"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
        >
          Let’s Build Together
        </a>
      </section>
    </main>
  )
}
