export default function Features() {
  const features = [
    {
      title: "Prebuilt Components",
      desc: "Hero, pricing, features, and testimonial components ready to drop into your pages.",
      icon: "🚀"
    },
    {
      title: "Responsive by Default",
      desc: "Layouts that look great on mobile, tablet, and desktop — built with Tailwind.",
      icon: "📱"
    },
    {
      title: "Developer Friendly",
      desc: "Clean folder structure, composable components and easy customization.",
      icon: "⚙️"
    }
  ]

  return (
    <section id="features" className="fade py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary">Features</h2>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
            Everything you need to build a modern landing page quickly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div key={i} className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 font-semibold text-xl text-primary">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
