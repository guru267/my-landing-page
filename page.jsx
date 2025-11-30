import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import Contact from "./components/Contact";


export default function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* HEADER */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">AutoBotWa</div>

          <nav className="hidden md:flex space-x-6 text-slate-700 font-medium">
            <a href="#features" className="hover:text-accent">Features</a>
            <a href="#pricing" className="hover:text-accent">Pricing</a>
            <a href="#testimonials" className="hover:text-accent">Testimonials</a>
            <a href="#contact" className="hover:text-accent">Contact</a>
          </nav>
        </div>
      </header>

      {/* MAIN SECTIONS */}
      <main className="flex-grow">
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
          <Contact /> 
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
