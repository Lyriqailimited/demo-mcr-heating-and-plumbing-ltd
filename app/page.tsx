const services: string[] = ["Heating installations", "Boiler repairs", "Central heating", "Plumbing repairs", "Pipe fitting", "Bathroom installations"]

const features = [
  {
    title: '24/7 Availability',
    description: 'Our AI receptionist never sleeps. Get answers and book appointments any time of day or night.',
    icon: '🕐',
  },
  {
    title: 'Instant Booking',
    description: 'Skip the hold music. Book a plumber in seconds with our intelligent scheduling system.',
    icon: '📅',
  },
  {
    title: 'Never Miss a Call',
    description: 'Every enquiry is handled immediately. No more missed leads or frustrated customers.',
    icon: '📞',
  },
]

export default function Home() {
  const bookingLink = process.env.GOOGLE_CALENDAR_BOOKING_LINK || '#book'

  return (
    <main className="min-h-screen bg-white">
      <section
        className="relative overflow-hidden py-24 px-6 text-white"
        style={{ background: 'linear-gradient(135deg, #2563eb 0%, #f59e0b 100%)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">MCR Heating and Plumbing Ltd</h1>
          <p className="text-xl mb-10 opacity-90">Expert heating and plumbing solutions across South Manchester, available 24/7</p>
          <a
            href="#widget"
            className="inline-block font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: '#f59e0b', color: '#ffffff' }}
          >
            Try AI Receptionist
          </a>
        </div>
      </section>

      <section id="widget" className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Talk to Our AI Receptionist</h2>
          <p className="text-gray-600">Get instant answers about our services, pricing, and availability.</p>
        </div>
        <div className="max-w-2xl mx-auto">
          <iframe
            src="/widget.html"
            title="AI Voice Receptionist"
            width="100%"
            height="600"
            style={{ border: 'none', borderRadius: '12px' }}
          />
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderTop: '3px solid #2563eb' }}
              >
                <p className="font-semibold text-gray-800">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Why an AI Receptionist?</h2>
          <p className="text-center text-gray-600 mb-12">Modern plumbing businesses trust AI to handle customer enquiries 24/7.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="book"
        className="py-20 px-6 text-white text-center"
        style={{ backgroundColor: '#f59e0b' }}
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">Book a free demo call and see the AI receptionist in action.</p>
          <a
            href={bookingLink}
            className="inline-block font-bold px-10 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: '#ffffff', color: '#f59e0b' }}
          >
            Book a Demo Call
          </a>
        </div>
      </section>
    </main>
  )
}
