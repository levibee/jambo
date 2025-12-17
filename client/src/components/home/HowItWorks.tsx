const steps = [
  {
    step: "1",
    title: "Search & Select",
    description: "Enter your details and choose from transfers or experiences."
  },
  {
    step: "2",
    title: "Book Securely",
    description: "Pay with M-Pesa, card, or cash. Instant confirmation."
  },
  {
    step: "3",
    title: "Meet & Enjoy",
    description: "Connect with your driver or host and enjoy the experience."
  },
  {
    step: "4",
    title: "Rate & Review",
    description: "Share your feedback to help improve our community."
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">How It Works</h2>
          <p className="text-gray-500">Simple, secure, and straightforward.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-xl border border-gray-100 text-center relative">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-primary font-bold flex items-center justify-center mx-auto mb-6">
                {item.step}
              </div>
              <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
