export default function Services() {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-6">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-2xl font-semibold mb-3">Website Development</h2>
          <p className="text-gray-600">
            Fast, modern, and scalable websites built with Next.js, React,
            and Tailwind CSS — optimized for performance and SEO.
          </p>
        </div>
        <div className="p-6 bg-white shadow rounded-xl">
          <h2 className="text-2xl font-semibold mb-3">AI Automation</h2>
          <p className="text-gray-600">
            Intelligent automation with AI chatbots, workflows, and
            integrations that save time and boost efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}
