export default function Contact() {
  return (
    <section id="contact" className="fade py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-primary text-center">Contact Us</h2>
        <p className="mt-2 text-center text-slate-600 max-w-xl mx-auto">
          Have a question or want to get in touch? Fill out the form below.
        </p>

        <form className="mt-10 space-y-6 bg-white p-6 rounded-lg shadow-md">
          <div>
            <label className="block text-sm font-medium text-slate-700">Name</label>
            <input 
              type="text" 
              className="w-full mt-2 p-3 border rounded-lg"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input 
              type="email" 
              className="w-full mt-2 p-3 border rounded-lg"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Message</label>
            <textarea 
              rows="4"
              className="w-full mt-2 p-3 border rounded-lg"
              placeholder="Write your message..."
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-accent transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
