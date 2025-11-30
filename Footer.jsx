export default function Footer() {
  return (
    <footer className="fade py-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <div className="text-xl font-semibold">AutoBotWa</div>
          <p className="mt-2 text-sm text-slate-200 max-w-sm">Landing page demo built with Next.js + Tailwind CSS.</p>
        </div>

        <div className="flex gap-8">
          <div>
            <h4 className="font-semibold">Product</h4>
            <ul className="mt-2 text-sm">
              <li>Features</li>
              <li>Pricing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Company</h4>
            <ul className="mt-2 text-sm">
              <li>About</li>
              <li>Careers</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-slate-200">
          © {new Date().getFullYear()} AutoBotWa — All rights reserved.
        </div>
      </div>
    </footer>
  )
}
