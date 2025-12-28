export default function About() {
    return (
      <div className="bg-white">
  
        {/* Hero Section */}
        <section className="bg-gray-900 text-white py-24">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold">
              About Our Real Estate Company
            </h1>
            <p className="mt-6 text-gray-300 max-w-3xl mx-auto">
              We help people find their dream homes and smart investments through
              trusted real estate solutions.
            </p>
          </div>
        </section>
  
        {/* Story Section */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
  
            <div>
              <h2 className="text-3xl font-bold text-primary">
                Our Story
              </h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Founded with a passion for excellence, our real estate company has
                been delivering high-quality residential and commercial properties
                to clients across Pakistan. We focus on transparency, integrity,
                and customer satisfaction.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Whether you are buying, selling, or investing, our expert team
                ensures a smooth and reliable property journey.
              </p>
            </div>
  
            <div>
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80"
                alt="Office"
                className="rounded-xl shadow-lg"
              />
            </div>
  
          </div>
        </section>
  
        {/* Stats Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
  
            <div>
              <h3 className="text-4xl font-bold text-accent">10+</h3>
              <p className="mt-2 text-gray-600">Years Experience</p>
            </div>
  
            <div>
              <h3 className="text-4xl font-bold text-accent">500+</h3>
              <p className="mt-2 text-gray-600">Properties Sold</p>
            </div>
  
            <div>
              <h3 className="text-4xl font-bold text-accent">300+</h3>
              <p className="mt-2 text-gray-600">Happy Clients</p>
            </div>
  
            <div>
              <h3 className="text-4xl font-bold text-accent">20+</h3>
              <p className="mt-2 text-gray-600">Cities Covered</p>
            </div>
  
          </div>
        </section>
  
        {/* Why Choose Us */}
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary">
              Why Choose Us
            </h2>
  
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
  
              <div className="p-8 bg-white shadow rounded-xl">
                <h4 className="text-xl font-semibold text-primary">
                  Trusted Agents
                </h4>
                <p className="mt-4 text-gray-600">
                  Professional agents with deep market knowledge.
                </p>
              </div>
  
              <div className="p-8 bg-white shadow rounded-xl">
                <h4 className="text-xl font-semibold text-primary">
                  Verified Listings
                </h4>
                <p className="mt-4 text-gray-600">
                  100% authentic properties with legal verification.
                </p>
              </div>
  
              <div className="p-8 bg-white shadow rounded-xl">
                <h4 className="text-xl font-semibold text-primary">
                  Customer Focused
                </h4>
                <p className="mt-4 text-gray-600">
                  We prioritize your needs and long-term satisfaction.
                </p>
              </div>
  
              <div className="p-8 bg-white shadow rounded-xl">
                <h4 className="text-xl font-semibold text-primary">
                  Secure Deals
                </h4>
                <p className="mt-4 text-gray-600">
                  Safe and transparent transactions every time.
                </p>
              </div>
  
            </div>
          </div>
        </section>
  
        {/* CTA */}
        <section className="bg-primary py-20 text-white text-center">
          <h2 className="text-3xl font-bold">
            Ready to Find Your Dream Property?
          </h2>
          <p className="mt-4 text-gray-200">
            Explore our latest listings and start your journey today.
          </p>
  
          <a
            href="/properties"
            className="inline-block mt-8 bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90"
          >
            View Properties
          </a>
        </section>
  
      </div>
    );
  }
  