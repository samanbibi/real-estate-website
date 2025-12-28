// src/pages/Contact/Contact.js
export default function Contact() {
    return (
      <div className="bg-gray-50">
  
        {/* Hero Section */}
        <section className="bg-gray-900 text-white  py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Get in Touch
          </h1>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
            Have questions about our properties or want to schedule a visit? Reach out and we’ll get back to you promptly.
          </p>
        </section>
  
        {/* Contact Form + Office Info */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
  
            {/* Form */}
            <div className="bg-white shadow rounded-xl p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">
                Send a Message
              </h2>
              <form className="space-y-4">
  
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-primary"
                />
  
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-primary"
                />
  
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-primary"
                />
  
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-primary"
                ></textarea>
  
                <button
                  type="submit"
                  className="bg-primary text-white px-6 py-3 rounded font-semibold hover: transition"
                >
                  Send Message
                </button>
  
              </form>
            </div>
  
            {/* Office Info */}
            <div className="bg-white shadow rounded-xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-primary">Office Information</h2>
  
              <div>
                <h4 className="font-semibold text-gray-700">Address</h4>
                <p className="text-gray-600 mt-1">65 Southern Main Road, Bamboo Village, La Romaine</p>
              </div>
  
              <div>
                <h4 className="font-semibold text-gray-700">Phone</h4>
                <p className="text-gray-600 mt-1">+92 300 1234567</p>
              </div>
  
              <div>
                <h4 className="font-semibold text-gray-700">Email</h4>
                <p className="text-gray-600 mt-1">info@ladnekmedia.com</p>
              </div>
  
              {/* Map Placeholder */}
              <div className="mt-4">
                <img
                  src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
                  alt="Map"
                  className="w-full rounded shadow"
                />
              </div>
  
            </div>
  
          </div>
        </section>
  
        {/* CTA Section */}
        <section className="bg-primary py-20 text-white text-center">
          <h2 className="text-3xl font-bold">Ready to Find Your Dream Property?</h2>
          <p className="mt-4 max-w-2xl mx-auto">Browse our latest listings and contact us today.</p>
          <a
            href="/properties"
            className="inline-block mt-8 bg-white text-accent px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            View Properties
          </a>
        </section>
  
      </div>
    );
  }
  