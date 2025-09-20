export default function Portfolio() {
  const projects = [
    {
      title: "AI Chatbot for Customer Support",
      description:
        "A conversational AI chatbot built to handle FAQs and automate support queries, reducing response time by 60%.",
      tech: ["Next.js", "OpenAI", "Tailwind CSS"],
    },
    {
      title: "Business Website for Startup",
      description:
        "A fast, SEO-optimized website designed to help a new startup establish its digital presence.",
      tech: ["React", "Next.js", "Vercel"],
    },
    {
      title: "Automation Workflow Tool",
      description:
        "Custom automation system integrating APIs to streamline repetitive business operations.",
      tech: ["Node.js", "Zapier API", "Supabase"],
    },
  ];

  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-6">Our Portfolio</h1>
      <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
        A showcase of Neuraval’s recent work in website development and AI
        automation.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-xl p-6 text-left hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-600">
              {project.title}
            </h2>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-sm bg-gray-100 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
