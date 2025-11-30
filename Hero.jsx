import Image from 'next/image'

export default function Hero() {
  return (
    <section className="fade py-20">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid gap-8 lg:grid-cols-2 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-primary">
            Build faster with <span className="text-accent">AI-powered</span> frontend components
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Launch production-ready landing pages in minutes. Reusable components, responsive layouts,
            and a developer-first workflow powered by Next.js and Tailwind CSS.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#pricing" className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary px-5 py-3 text-base font-medium text-white hover:opacity-95">
              Get Started
            </a>
            <a href="#features" className="inline-flex items-center justify-center rounded-md px-5 py-3 text-base font-medium text-primary border border-slate-200 hover:bg-slate-100">
              Learn More
            </a>
          </div>

          <div className="mt-6 text-sm text-slate-500">
            <span className="inline-block mr-2">Trusted by</span>
            <span className="inline-block font-medium">200+ teams</span>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md">
            <Image
              src="/placeholder-illustration.svg"
              alt="illustration"
              width={640}
              height={360}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
