export default function Pricing() {
  const plans = [
    { name: "Starter", price: "Free", bullets: ["1 project", "Community support"] },
    { name: "Pro", price: "₹999/mo", bullets: ["Unlimited projects", "Email support", "Priority updates"] },
    { name: "Enterprise", price: "Contact", bullets: ["SLA", "Dedicated onboarding", "Custom integrations"] }
  ];

  return (
    <section id="pricing" className="fade py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-primary">Pricing</h2>
        <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
          Simple pricing with predictable features — choose a plan that fits you.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p, i) => (
            <div key={i} className="p-6 border rounded-lg shadow-sm flex flex-col">
              <div className="text-sm font-semibold text-slate-500">{p.name}</div>
              <div className="mt-4 text-2xl font-bold">{p.price}</div>
              <ul className="mt-4 space-y-2 text-slate-600 flex-grow">
                {p.bullets.map((b, idx) => <li key={idx}>• {b}</li>)}
              </ul>

              {/* Animated Button Here */}
              <div className="mt-6">
                <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-accent transition-all duration-300">
                  Choose
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
