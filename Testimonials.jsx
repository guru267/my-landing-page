export default function Testimonials() {
  const items = [
    { name: "Priya R.", role: "Product Manager", quote: "Saved our team hours of work. Great DX and design." },
    { name: "Anand K.", role: "Founder", quote: "Superb components — shipped our landing page in a day." },
    { name: "Meera S.", role: "Designer", quote: "Clean code and easy to tweak. Loved it." }
  ];

  return (
    <section id="testimonials" className="fade py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold text-primary">What customers say</h2>
        <p className="mt-2 text-slate-600">Real stories from people building with this template.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <blockquote key={i} className="p-5 bg-white rounded-lg border">
              <p className="text-slate-700">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-slate-500">
                — {t.name}, <span className="font-medium">{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
