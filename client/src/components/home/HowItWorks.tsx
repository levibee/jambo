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

import bgPattern from "@assets/generated_images/dark_abstract_topographic_map_of_kenya_texture.png";

export function HowItWorks() {
  return (
    <section className="py-24 bg-card/30 border-y border-white/5 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img src={bgPattern} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg">Simple, secure, and straightforward.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="bg-card p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10 font-heading font-black text-6xl text-primary transform translate-x-2 -translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform">
                {item.step}
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
                {item.step}
              </div>
              <h3 className="font-bold text-xl text-white mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
